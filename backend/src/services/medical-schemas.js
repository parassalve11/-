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
const interpretationSchema = z.object({
  explanation: z.string().min(20).max(4e3),
  status: z.enum(["Normal", "Borderline", "Critical"]),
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
  interpretationSchema,
  labParameterSchema,
  parsedHeaderSchema,
  parsedParametersSchema
};
