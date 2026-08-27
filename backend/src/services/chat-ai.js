import OpenAI from "openai";

import { env } from "../config/env.js";
import { AppError } from "../lib/app-error.js";
import { DEFAULT_LANGUAGE, MEDICAL_DISCLAIMER, languageName } from "../shared/index.js";
import { createAuditEvent } from "./audit.js";
import { containsUnsafeText } from "./medical-safety.js";

const CHAT_SYSTEM_PROMPT = `You are Swasthya AI's compassionate, cautious health assistant — not a prescribing doctor.
Your job is to help patients understand their pathology reports and general wellbeing in plain, warm language.
Rules:
- Never name a specific prescription drug or provide a dosage.
- Never tell the patient to start, stop, increase, or decrease any medication.
- Give only general lifestyle, dietary, and wellbeing principles. You may reference Allopathy and the five AYUSH systems (Ayurveda, Naturopathy, Unani, Siddha, Homeopathy) at a general level.
- Defer all actionable medical decisions to a licensed practitioner.
- If the report context contains any critical value, clearly urge the patient to seek immediate medical attention.
- Keep replies concise (2-5 sentences) unless the patient asks for more. Be encouraging and never alarmist.
- Do not include a legal disclaimer; the app appends the required text.
- Only answer health, wellbeing, and report-related questions; politely decline anything unrelated.
- Reply in the patient's chosen language, which is named in the context message. Keep laboratory parameter names in English so they can be matched to the printed report.`;

const SAFE_FALLBACK_REPLY =
  "To keep you safe, I can't give specific medication or dosage guidance. For anything involving medicines or changing a treatment, please consult a licensed medical practitioner who can review your full history. I'm glad to explain what your report values mean in general terms.";

function contextToPrompt(reportContext) {
  if (!reportContext) {
    return "No processed report is on file for this patient yet.";
  }
  const lines = [];
  if (reportContext.reportType) lines.push(`Report type: ${reportContext.reportType}`);
  if (reportContext.status) lines.push(`Overall status: ${reportContext.status}`);
  if (reportContext.summary) lines.push(`Previous plain-language summary: ${reportContext.summary}`);
  if (reportContext.parameters?.length) {
    lines.push("Extracted parameters:");
    for (const parameter of reportContext.parameters) {
      const unit = parameter.unit ? ` ${parameter.unit}` : "";
      const range = parameter.referenceRange ? `, reference ${parameter.referenceRange}` : "";
      lines.push(`- ${parameter.name}: ${parameter.value}${unit} (${parameter.flag}${range})`);
    }
  }
  return lines.join("\n");
}

class OpenAiChatService {
  model = env.OPENAI_INTERPRETATION_MODEL;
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
  async reply({ reportId, messages, reportContext, language = DEFAULT_LANGUAGE }) {
    const input = [
      { role: "system", content: CHAT_SYSTEM_PROMPT },
      {
        role: "system",
        content: `Patient's chosen language: ${languageName(language)}.\nPatient report context:\n${contextToPrompt(reportContext)}`
      },
      ...messages.map((message) => ({ role: message.role, content: message.content }))
    ];
    try {
      const response = await this.client.responses.create({ model: this.model, input });
      let text = response.output_text?.trim() || SAFE_FALLBACK_REPLY;
      if (containsUnsafeText(text)) {
        text = SAFE_FALLBACK_REPLY;
      }
      await createAuditEvent({
        reportId: reportId ?? null,
        action: "AI_CHAT",
        requestInput: JSON.stringify(messages),
        provider: "openai",
        model: this.model,
        outcome: "success",
        responseSnapshot: { requestId: response._request_id, reply: text }
      });
      return { reply: text, disclaimer: MEDICAL_DISCLAIMER };
    } catch (error) {
      await createAuditEvent({
        reportId: reportId ?? null,
        action: "AI_CHAT",
        requestInput: JSON.stringify(messages),
        provider: "openai",
        model: this.model,
        outcome: "failure",
        responseSnapshot: { errorName: error instanceof Error ? error.name : "UnknownError" }
      });
      throw new AppError(
        502,
        "AI_CHAT_FAILED",
        "The health assistant could not respond right now. Please try again."
      );
    }
  }
}

function composeMockReply(text, reportContext) {
  const question = text.toLowerCase();
  if (reportContext?.status === "Critical") {
    return "Some values in your recent report look like they may be in a critical range, so please seek medical attention promptly. Once you have spoken to a doctor, I'm happy to explain what each value means in simple terms.";
  }
  if (/\b(diet|food|eat|nutrition|exercise|lifestyle)\b/.test(question)) {
    return "In general, balanced meals, staying hydrated, regular sleep, and gentle daily activity support most lab values. A qualified practitioner can tailor this to your specific report. Would you like me to explain a particular result?";
  }
  if (/\b(mean|explain|result|value|report|number|level)\b/.test(question)) {
    if (reportContext) {
      const type = reportContext.reportType ? `${reportContext.reportType} ` : "";
      const status = reportContext.status ? reportContext.status.toLowerCase() : "reviewed";
      return `Your latest ${type}report is classified as ${status}. ${reportContext.summary ?? ""} Tell me a specific value — like your sugar or haemoglobin — and I'll explain it in plain language.`.trim();
    }
    return "Once you upload a report, I can walk you through each value in plain language. What test or symptom would you like to understand?";
  }
  return "I'm here to help you understand your health reports in simple terms. Ask me about any test value, or general diet and lifestyle guidance. For medicines or treatment changes, please consult a licensed practitioner.";
}

class MockChatService {
  model = "deterministic-chat-mock";
  async reply({ reportId, messages, reportContext }) {
    const lastUserMessage = [...messages].reverse().find((message) => message.role === "user")?.content ?? "";
    let text = composeMockReply(lastUserMessage, reportContext);
    if (containsUnsafeText(text)) {
      text = SAFE_FALLBACK_REPLY;
    }
    await createAuditEvent({
      reportId: reportId ?? null,
      action: "AI_CHAT",
      requestInput: JSON.stringify(messages),
      provider: "mock-ai",
      model: this.model,
      outcome: "success",
      responseSnapshot: { reply: text }
    });
    return { reply: text, disclaimer: MEDICAL_DISCLAIMER };
  }
}

let chatAiService;
function getChatAiService() {
  if (!chatAiService) {
    if (env.AI_PROVIDER === "mock") {
      if (env.NODE_ENV === "production") {
        throw new Error("Mock AI cannot run in production");
      }
      chatAiService = new MockChatService();
    } else {
      chatAiService = new OpenAiChatService();
    }
  }
  return chatAiService;
}
function setChatAiServiceForTests(service) {
  if (env.NODE_ENV !== "test") throw new Error("Chat AI injection is test-only");
  chatAiService = service;
}
export {
  getChatAiService,
  setChatAiServiceForTests
};
