const CRITICAL_RULES = [
  {
    matches: /\b(glucose|blood sugar)\b/i,
    unit: /mg\/?dL/i,
    isCritical: (v) => v <= 40 || v >= 400
  },
  { matches: /\bpotassium\b/i, isCritical: (v) => v < 2.5 || v > 6.5 },
  { matches: /\bsodium\b/i, isCritical: (v) => v < 120 || v > 160 },
  { matches: /\b(ha?emoglobin|hgb)\b/i, isCritical: (v) => v < 6.5 || v > 20 },
  { matches: /\bplatelets?\b/i, isCritical: (v) => v < 2e4 || v > 1e6 },
  { matches: /\bcreatinine\b/i, unit: /mg\/?dL/i, isCritical: (v) => v >= 10 },
  { matches: /\bhba1c\b/i, isCritical: (v) => v >= 14 }
];
function rangeFlag(value, referenceRange) {
  if (!referenceRange) {
    return null;
  }
  const numbers = referenceRange.match(/-?\d+(?:\.\d+)?/g)?.map(Number) ?? [];
  if (numbers.length >= 2) {
    const [minimum, maximum] = numbers;
    if (minimum !== void 0 && value < minimum) return "low";
    if (maximum !== void 0 && value > maximum) return "high";
    return "normal";
  }
  if (/^[<\u2264]/.test(referenceRange.trim()) && numbers[0] !== void 0) {
    return value <= numbers[0] ? "normal" : "high";
  }
  if (/^[>\u2265]/.test(referenceRange.trim()) && numbers[0] !== void 0) {
    return value >= numbers[0] ? "normal" : "low";
  }
  return null;
}
function determineParameterFlag(parameter) {
  const criticalRule = CRITICAL_RULES.find(
    (rule) => rule.matches.test(parameter.name) && (!rule.unit || rule.unit.test(parameter.unit ?? "")) && rule.isCritical(parameter.value)
  );
  if (criticalRule) {
    return "critical";
  }
  return rangeFlag(parameter.value, parameter.referenceRange) ?? parameter.flag;
}
function enforceDeterministicFlags(parameters) {
  return parameters.map((parameter) => ({
    ...parameter,
    flag: determineParameterFlag(parameter)
  }));
}
function statusFromParameters(parameters) {
  if (parameters.some((parameter) => parameter.flag === "critical")) return "Critical";
  if (parameters.some((parameter) => parameter.flag === "low" || parameter.flag === "high")) {
    return "Borderline";
  }
  return "Normal";
}
const UNSAFE_OUTPUT_PATTERNS = [
  /\b\d+(?:\.\d+)?\s*(?:mg|mcg|\u00b5g|g|ml|mL|tablet(?:s)?|capsule(?:s)?)\b/i,
  /\b(?:start|stop|discontinue|increase|decrease|take|use)\b.{0,30}\bmedicat(?:ion|ions|e)\b/i,
  /\b(?:metformin|insulin|atorvastatin|rosuvastatin|amlodipine|telmisartan|losartan|warfarin|aspirin|levothyroxine|prednisone|azithromycin|amoxicillin)\b/i
];
function containsUnsafeText(value) {
  return UNSAFE_OUTPUT_PATTERNS.some((pattern) => pattern.test(value ?? ""));
}
// Every free-text field the patient will read has to clear the same filter —
// diet, lifestyle, and the medication discussion included — not just the
// explanation and the six-system guidance.
function containsUnsafeMedicalAdvice(value) {
  const combined = [
    value.explanation,
    value.medicationDiscussion ?? "",
    value.dietPlan?.note ?? "",
    ...(value.dietPlan?.emphasise ?? []),
    ...(value.dietPlan?.limit ?? []),
    ...(value.lifestylePlan ?? []),
    ...Object.values(value.pathyGuidance)
  ].join("\n");
  return containsUnsafeText(combined);
}
function safeFallbackGuidance(status) {
  const urgent = status === "Critical" ? " One or more results may be in a dangerous range. Seek immediate medical attention." : "";
  return {
    explanation: `Your report has been classified as ${status.toLowerCase()} based on the available laboratory values.${urgent} A qualified medical practitioner should review the complete report alongside your symptoms and history. Avoid making medication changes based on this summary.`,
    dietPlan: {
      emphasise: [
        "Seasonal vegetables and fruit at most meals",
        "Whole grains such as jowar, bajra, or hand-pounded rice",
        "Pulses, dals, curd, or eggs for steady protein",
        "Water through the day rather than sweetened drinks"
      ],
      limit: [
        "Deep-fried snacks and bakery items",
        "Added sugar, sweets, and packaged juices",
        "Excess salt and ready-to-eat packaged food"
      ],
      note: "These are general balanced-plate principles. A registered dietitian can match portions to this report, your build, and any conditions you already live with."
    },
    lifestylePlan: [
      "Aim for 30 minutes of walking or comparable activity on most days",
      "Keep a consistent sleep and wake time, targeting seven to eight hours",
      "Add a short daily wind-down such as slow breathing or a quiet walk",
      "Repeat the test on the schedule your doctor recommends rather than guessing"
    ],
    medicationDiscussion: "This summary does not recommend any medicine. Take the original laboratory report to a licensed practitioner, tell them about anything you already take, including supplements and traditional preparations, and ask whether treatment or only monitoring is appropriate for these values.",
    learningTopics: ["lifestyle", "nutrition"],
    pathyGuidance: {
      ayurveda: "Discuss constitution-appropriate food, sleep, and daily-routine principles with a qualified Ayurveda practitioner. Do not use herbs or remedies without checking for interactions.",
      naturopathy: "Focus on balanced meals, hydration, restorative sleep, and suitable activity after professional review. Avoid restrictive diets or intensive practices without supervision.",
      unani: "A qualified Unani practitioner may discuss general diet and lifestyle principles after reviewing your full health history. Avoid self-treatment with medicinal preparations.",
      siddha: "Seek individualized lifestyle and dietary guidance from a qualified Siddha practitioner. Do not begin mineral, herbal, or other preparations without professional oversight.",
      homeopathy: "If you choose this system, consult a qualified practitioner and continue evidence-based medical evaluation. Do not delay urgent or necessary conventional care.",
      allopathy: "Arrange review with a licensed medical practitioner who can interpret the results in clinical context. Follow-up testing or treatment decisions require that professional assessment."
    }
  };
}
export {
  containsUnsafeMedicalAdvice,
  containsUnsafeText,
  determineParameterFlag,
  enforceDeterministicFlags,
  safeFallbackGuidance,
  statusFromParameters
};
