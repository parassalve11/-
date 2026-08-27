import { z } from "zod";
const parsedHeaderSchema = z.object({
  patientName: z.string().max(200).nullable(),
  age: z.number().int().min(0).max(125).nullable(),
  gender: z.enum(["male", "female", "other"]).nullable(),
  labName: z.string().max(300).nullable(),
  reportDate: z.string().max(40).nullable(),
  reportType: z.string().max(120).nullable()
});
const labParameterSchema = z.object({
  name: z.string().min(1).max(200),
  value: z.number(),
  unit: z.string().max(50).nullable(),
  referenceRange: z.string().max(100).nullable(),
  flag: z.enum(["normal", "low", "high", "critical"])
});
const parsedParametersSchema = z.object({
  parameters: z.array(labParameterSchema).max(300)
});
// Diet, lifestyle, and medication guidance are separate fields rather than one
// prose blob so the app can lay each out as its own card and the safety filter
// can inspect them individually.
const dietPlanSchema = z.object({
  emphasise: z.array(z.string().min(3).max(200)).max(8),
  limit: z.array(z.string().min(3).max(200)).max(8),
  note: z.string().min(10).max(600)
});
const interpretationSchema = z.object({
  explanation: z.string().min(20).max(4e3),
  status: z.enum(["Normal", "Borderline", "Critical"]),
  dietPlan: dietPlanSchema,
  lifestylePlan: z.array(z.string().min(5).max(300)).max(8),
  // Deliberately non-prescriptive: the classes of treatment a clinician might
  // review, and what to ask them. Never a drug name or a dose.
  medicationDiscussion: z.string().min(20).max(1200),
  // Topic keywords only. Links are resolved from a curated catalogue in
  // `health-resources.js` so the model can never invent a URL.
  learningTopics: z.array(z.string().min(3).max(60)).max(6),
  pathyGuidance: z.object({
    ayurveda: z.string().min(10).max(1500),
    naturopathy: z.string().min(10).max(1500),
    unani: z.string().min(10).max(1500),
    siddha: z.string().min(10).max(1500),
    homeopathy: z.string().min(10).max(1500),
    allopathy: z.string().min(10).max(1500)
  })
});
export {
  dietPlanSchema,
  interpretationSchema,
  labParameterSchema,
  parsedHeaderSchema,
  parsedParametersSchema
};
