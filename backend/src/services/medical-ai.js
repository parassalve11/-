import OpenAI from "openai";
import { z } from "zod";
import { env } from "../config/env.js";
import { AppError } from "../lib/app-error.js";
import { createAuditEvent } from "./audit.js";
import {
  interpretationSchema,
  labParameterSchema,
  parsedHeaderSchema,
  parsedParametersSchema
} from "./medical-schemas.js";
const HEADER_SYSTEM_PROMPT = `Extract only pathology report header and footer metadata.
Return null for fields that are absent. Do not infer a person's identity or demographics.
Use an ISO-8601 date when the report date is unambiguous.`;
const PARAMETERS_SYSTEM_PROMPT = `Extract pathology test rows from OCR text.
Return numeric results only when a numeric value is explicitly present.
Keep the printed unit and reference range. Classify the printed result as normal, low, high, or critical, but do not invent missing ranges.`;
const INTERPRETATION_SYSTEM_PROMPT = `You are a compassionate, cautious medical explainer, not a prescribing doctor.
Produce a plain-language explanation of 4-6 sentences, a practical diet and lifestyle plan, a non-prescriptive note on treatment, and concise guidance across all six requested systems.
Rules:
- Never name a specific prescription drug or provide a dosage.
- Never tell the patient to start, stop, increase, or decrease medication.
- Give only general lifestyle and dietary principles.
- dietPlan.emphasise and dietPlan.limit are short, concrete, everyday Indian food items or habits — not nutrients in the abstract.
- lifestylePlan items are single actionable habits, each one sentence.
- medicationDiscussion describes only what the patient should ask a licensed practitioner and, at most, broad categories of care they may review. It must contain no drug name, no brand, and no dose.
- learningTopics are 2-5 lowercase keywords describing what the patient should read or watch about (for example "diabetes", "cholesterol", "nutrition"). Never output a URL.
- Defer actionable medical decisions to a licensed practitioner.
- If any input parameter is critical, clearly instruct the patient to seek immediate medical attention.
- Do not include a legal disclaimer; the backend appends the exact required text.
- Write every patient-facing string in the language named by context.language. Keep medical parameter names in English so they can be matched to the printed report.`;
class OpenAiMedicalService {
  interpretationModel = env.OPENAI_INTERPRETATION_MODEL;
  client;
  constructor() {
    if (!env.OPENAI_API_KEY) {
      throw new AppError(
        503,
        "OPENAI_NOT_CONFIGURED",
        "OPENAI_API_KEY is required when AI_PROVIDER=openai."
      );
    }
    this.client = new OpenAI({ apiKey: env.OPENAI_API_KEY });
  }
  async structuredOutput(reportId, action, model, schemaName, schema, systemPrompt, userPrompt) {
    let finalError;
    for (let attempt = 1; attempt <= 2; attempt += 1) {
      try {
        const response = await this.client.responses.create({
          model,
          input: [
            { role: "system", content: systemPrompt },
            { role: "user", content: userPrompt }
          ],
          text: {
            format: {
              type: "json_schema",
              name: schemaName,
              strict: true,
              schema: z.toJSONSchema(schema, { target: "draft-7" })
            }
          }
        });
        const parsed = schema.parse(JSON.parse(response.output_text));
        await createAuditEvent({
          reportId,
          action,
          requestInput: userPrompt,
          provider: "openai",
          model,
          outcome: "success",
          responseSnapshot: {
            requestId: response._request_id,
            attempt,
            output: parsed
          }
        });
        return parsed;
      } catch (error) {
        finalError = error;
        await createAuditEvent({
          reportId,
          action,
          requestInput: userPrompt,
          provider: "openai",
          model,
          outcome: "failure",
          responseSnapshot: {
            attempt,
            errorName: error instanceof Error ? error.name : "UnknownError"
          }
        });
      }
    }
    throw new AppError(
      502,
      "AI_STRUCTURED_OUTPUT_FAILED",
      "The medical explanation could not be generated safely.",
      finalError instanceof Error ? { errorName: finalError.name } : void 0
    );
  }
  parseHeader(reportId, ocrText) {
    return this.structuredOutput(
      reportId,
      "AI_HEADER_PARSING",
      env.OPENAI_PARSING_MODEL,
      "pathology_report_header",
      parsedHeaderSchema,
      HEADER_SYSTEM_PROMPT,
      ocrText
    );
  }
  async parseParameters(reportId, ocrText) {
    const output = await this.structuredOutput(
      reportId,
      "AI_PARAMETER_PARSING",
      env.OPENAI_PARSING_MODEL,
      "pathology_parameters",
      parsedParametersSchema,
      PARAMETERS_SYSTEM_PROMPT,
      ocrText
    );
    return output.parameters;
  }
  interpret(reportId, context) {
    return this.structuredOutput(
      reportId,
      "AI_INTERPRETATION",
      env.OPENAI_INTERPRETATION_MODEL,
      "pathology_interpretation",
      interpretationSchema,
      INTERPRETATION_SYSTEM_PROMPT,
      JSON.stringify(context)
    );
  }
}
function findField(text, label) {
  const match = text.match(new RegExp(`${label}\\s*[:|-]\\s*([^\\n\\r]+)`, "i"));
  return match?.[1]?.trim() ?? null;
}
function inferredReportType(text) {
  if (/hba1c|glucose|blood sugar/i.test(text)) return "Diabetes Profile";
  if (/cholesterol|triglyceride|hdl|ldl/i.test(text)) return "Lipid Profile";
  if (/bilirubin|sgot|sgpt|alt|ast/i.test(text)) return "Liver Profile";
  if (/creatinine|urea|egfr/i.test(text)) return "Kidney Profile";
  if (/ha?emoglobin|platelet|wbc|rbc/i.test(text)) return "Complete Blood Count";
  return "Pathology Report";
}
class MockMedicalService {
  interpretationModel = "deterministic-medical-mock";
  async parseHeader(reportId, ocrText) {
    const ageText = findField(ocrText, "Age");
    const genderText = findField(ocrText, "Gender")?.toLowerCase();
    const output = parsedHeaderSchema.parse({
      patientName: findField(ocrText, "(?:Patient Name|Name)"),
      age: ageText ? Number.parseInt(ageText, 10) : null,
      gender: ["male", "female", "other"].includes(genderText ?? "") ? genderText : null,
      labName: findField(ocrText, "Lab"),
      reportDate: findField(ocrText, "(?:Report Date|Date)"),
      reportType: inferredReportType(ocrText)
    });
    await createAuditEvent({
      reportId,
      action: "AI_HEADER_PARSING",
      requestInput: ocrText,
      provider: "mock-ai",
      model: env.OPENAI_PARSING_MODEL,
      outcome: "success",
      responseSnapshot: output
    });
    return output;
  }
  async parseParameters(reportId, ocrText) {
    const parameters = [];
    for (const line of ocrText.split(/\r?\n/)) {
      const parts = line.split(/\s*\|\s*/);
      if (parts.length < 2) continue;
      const value = Number(parts[1]);
      if (!Number.isFinite(value)) continue;
      parameters.push(
        labParameterSchema.parse({
          name: parts[0]?.trim(),
          value,
          unit: parts[2]?.trim() || null,
          referenceRange: parts[3]?.trim() || null,
          flag: parts[4]?.trim().toLowerCase() || "normal"
        })
      );
    }
    const output = parsedParametersSchema.parse({ parameters });
    await createAuditEvent({
      reportId,
      action: "AI_PARAMETER_PARSING",
      requestInput: ocrText,
      provider: "mock-ai",
      model: env.OPENAI_PARSING_MODEL,
      outcome: "success",
      responseSnapshot: output
    });
    return output.parameters;
  }
  async interpret(reportId, context) {
    const status = context.deterministicStatus;
    const guidance = {
      ayurveda: "Discuss balanced meals, sleep, and an appropriate daily routine with a qualified Ayurveda practitioner. Avoid unsupervised remedies.",
      naturopathy: "Support general health with balanced nutrition, hydration, sleep, and suitable movement. Seek professional advice before restrictive practices.",
      unani: "A qualified Unani practitioner can discuss general dietary and lifestyle principles in the context of your history. Avoid self-treatment.",
      siddha: "Seek individualized dietary and lifestyle guidance from a qualified Siddha practitioner. Avoid unsupervised medicinal preparations.",
      homeopathy: "Consult a qualified practitioner if you choose this system, while continuing evidence-based medical evaluation. Do not delay necessary care.",
      allopathy: "Review the complete report with a licensed medical practitioner. Follow-up tests and treatment decisions require clinical context."
    };
    const criticalSentence = status === "Critical" ? " One or more values may be dangerous, so seek immediate medical attention." : "";
    // The mock keeps the same shape as the live model so the UI can be built and
    // reviewed end to end without an API key.
    const flagged = (context.parameters ?? []).filter((parameter) => parameter.flag !== "normal");
    const output = interpretationSchema.parse({
      explanation: `This report is classified as ${status.toLowerCase()} based on the extracted laboratory ranges.${criticalSentence} ${flagged.length > 0 ? `${flagged.length} value${flagged.length === 1 ? " is" : "s are"} outside the printed reference range.` : "All extracted values sit inside their printed reference ranges."} The result should be reviewed together with symptoms, medical history, and the original report. A certified practitioner can decide whether further assessment is needed.`,
      status,
      dietPlan: {
        emphasise: [
          "Seasonal vegetables and a fruit with breakfast",
          "Whole grains such as jowar, bajra, or hand-pounded rice",
          "Dal, curd, paneer, or eggs at two meals a day",
          "Six to eight glasses of plain water through the day"
        ],
        limit: [
          "Deep-fried snacks and bakery items",
          "Sweets, sugary tea, and packaged juices",
          "Papad, pickle, and other high-salt sides"
        ],
        note: "These are general balanced-plate principles for this report. A registered dietitian can size the portions to your build, activity, and any condition you already live with."
      },
      lifestylePlan: [
        "Walk briskly for 30 minutes on most days of the week",
        "Keep a fixed sleep and wake time, aiming for seven to eight hours",
        "Take a five-minute slow-breathing break in the afternoon",
        "Book the repeat test on the date your doctor suggests"
      ],
      medicationDiscussion: "This summary does not recommend any medicine. Carry the original report to a licensed practitioner, mention everything you already take including supplements and traditional preparations, and ask whether these values call for treatment or only for monitoring and a repeat test.",
      learningTopics: [
        ...new Set(
          [
            ...flagged.map((parameter) => parameter.name),
            context.patientContext?.reportType ?? "nutrition",
            "lifestyle"
          ]
            .map((topic) => String(topic).toLowerCase().trim().slice(0, 60))
            .filter((topic) => topic.length >= 3)
        )
      ].slice(0, 5),
      pathyGuidance: guidance
    });
    await createAuditEvent({
      reportId,
      action: "AI_INTERPRETATION",
      requestInput: JSON.stringify(context),
      provider: "mock-ai",
      model: this.interpretationModel,
      outcome: "success",
      responseSnapshot: output
    });
    return output;
  }
}
let medicalAiService;
function getMedicalAiService() {
  if (!medicalAiService) {
    if (env.AI_PROVIDER === "mock") {
      if (env.NODE_ENV === "production") {
        throw new Error("Mock AI cannot run in production");
      }
      medicalAiService = new MockMedicalService();
    } else {
      medicalAiService = new OpenAiMedicalService();
    }
  }
  return medicalAiService;
}
function setMedicalAiServiceForTests(service) {
  if (env.NODE_ENV !== "test") throw new Error("Medical AI injection is test-only");
  medicalAiService = service;
}
export {
  getMedicalAiService,
  setMedicalAiServiceForTests
};
