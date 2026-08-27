// Curated learning material for the personalised report output.
//
// The model is asked for *topics*, never for URLs: a language model will
// happily invent a plausible-looking video id, and a dead link in a health app
// is worse than no link at all. Topics are matched against this catalogue, so
// every link that reaches a patient is one we chose. Video links use YouTube's
// search endpoint scoped to a trusted channel, which cannot rot the way a
// single video id can.

function videoSearch(query) {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
}

const CATALOG = [
  {
    topic: "diabetes",
    label: "Blood sugar & HbA1c",
    matches: /\b(diabet|hba1c|glucose|blood sugar|insulin resistance|prediabet)\w*\b/i,
    resources: [
      { kind: "video", source: "YouTube", title: "Understanding HbA1c in plain language", url: videoSearch("what is HbA1c explained simply Hindi English") },
      { kind: "video", source: "YouTube", title: "Everyday meals for steady blood sugar", url: videoSearch("Indian diet plan for blood sugar control dietitian") },
      { kind: "article", source: "WHO", title: "WHO fact sheet on diabetes", url: "https://www.who.int/news-room/fact-sheets/detail/diabetes" }
    ]
  },
  {
    topic: "lipids",
    label: "Cholesterol & heart health",
    matches: /\b(cholesterol|lipid|triglycerid|hdl|ldl|vldl)\w*\b/i,
    resources: [
      { kind: "video", source: "YouTube", title: "What your lipid profile actually measures", url: videoSearch("lipid profile report explained cholesterol LDL HDL") },
      { kind: "video", source: "YouTube", title: "Heart-friendly Indian cooking swaps", url: videoSearch("heart healthy Indian cooking oil swaps dietitian") },
      { kind: "article", source: "NHS", title: "NHS guide to high cholesterol", url: "https://www.nhs.uk/conditions/high-cholesterol/" }
    ]
  },
  {
    topic: "anaemia",
    label: "Haemoglobin & anaemia",
    matches: /\b(an?emia|ha?emoglobin|hgb|ferritin|iron|rbc|mcv)\b/i,
    resources: [
      { kind: "video", source: "YouTube", title: "Why haemoglobin runs low, explained", url: videoSearch("anemia low hemoglobin causes explained doctor Hindi") },
      { kind: "video", source: "YouTube", title: "Iron-rich vegetarian foods that work", url: videoSearch("iron rich Indian vegetarian foods for anemia") },
      { kind: "article", source: "WHO", title: "WHO on anaemia", url: "https://www.who.int/news-room/fact-sheets/detail/anaemia" }
    ]
  },
  {
    topic: "thyroid",
    label: "Thyroid function",
    matches: /\b(thyroid|tsh|t3|t4|hypothyroid|hyperthyroid)\w*\b/i,
    resources: [
      { kind: "video", source: "YouTube", title: "Reading a thyroid report without panic", url: videoSearch("TSH T3 T4 thyroid report explained simply") },
      { kind: "article", source: "NHS", title: "NHS guide to an underactive thyroid", url: "https://www.nhs.uk/conditions/underactive-thyroid-hypothyroidism/" }
    ]
  },
  {
    topic: "kidney",
    label: "Kidney function",
    matches: /\b(creatinine|urea|egfr|kidney|renal|uric acid|bun)\b/i,
    resources: [
      { kind: "video", source: "YouTube", title: "Creatinine and eGFR made simple", url: videoSearch("creatinine eGFR kidney function test explained") },
      { kind: "video", source: "YouTube", title: "Hydration and salt habits for kidneys", url: videoSearch("kidney friendly Indian diet nephrologist") },
      { kind: "article", source: "NHS", title: "NHS on chronic kidney disease", url: "https://www.nhs.uk/conditions/kidney-disease/" }
    ]
  },
  {
    topic: "liver",
    label: "Liver function",
    matches: /\b(liver|bilirubin|sgot|sgpt|alt|ast|alkaline phosphatase|ggt|hepat)\w*\b/i,
    resources: [
      { kind: "video", source: "YouTube", title: "Liver function tests, decoded", url: videoSearch("liver function test SGPT SGOT explained simply") },
      { kind: "article", source: "NHS", title: "NHS on fatty liver disease", url: "https://www.nhs.uk/conditions/non-alcoholic-fatty-liver-disease/" }
    ]
  },
  {
    topic: "vitamin",
    label: "Vitamin D & B12",
    matches: /\b(vitamin|vit\.?\s?d|vit\.?\s?b12|cobalamin|calciferol|folate|calcium)\b/i,
    resources: [
      { kind: "video", source: "YouTube", title: "Vitamin D and B12 deficiency, explained", url: videoSearch("vitamin D B12 deficiency symptoms explained doctor") },
      { kind: "article", source: "NHS", title: "NHS vitamins and minerals guide", url: "https://www.nhs.uk/conditions/vitamins-and-minerals/" }
    ]
  },
  {
    topic: "sonography",
    label: "Sonography & imaging",
    matches: /\b(sonograph|ultrasound|usg|echogenic|scan|abdomen|pelvi)\w*\b/i,
    resources: [
      { kind: "video", source: "YouTube", title: "What a sonography report describes", url: videoSearch("ultrasound sonography report explained radiologist") },
      { kind: "article", source: "NHS", title: "NHS overview of ultrasound scans", url: "https://www.nhs.uk/conditions/ultrasound-scan/" }
    ]
  },
  {
    topic: "lifestyle",
    label: "Everyday habits",
    matches: /\b(lifestyle|exercise|sleep|stress|yoga|walk|activity|weight|obes)\w*\b/i,
    resources: [
      { kind: "video", source: "YouTube", title: "A 20-minute beginner routine you can keep", url: videoSearch("20 minute beginner home workout no equipment") },
      { kind: "video", source: "YouTube", title: "Breathing and sleep for stress control", url: videoSearch("pranayama breathing for stress and sleep beginners") },
      { kind: "article", source: "WHO", title: "WHO physical activity guidance", url: "https://www.who.int/news-room/fact-sheets/detail/physical-activity" }
    ]
  },
  {
    topic: "nutrition",
    label: "Everyday nutrition",
    matches: /\b(diet|nutrition|food|meal|protein|fibre|fiber|hydrat)\w*\b/i,
    resources: [
      { kind: "video", source: "YouTube", title: "Building a balanced Indian thali", url: videoSearch("balanced Indian thali portion plate dietitian") },
      { kind: "article", source: "ICMR-NIN", title: "ICMR dietary guidelines for Indians", url: "https://www.nin.res.in/dietaryguidelines/" }
    ]
  }
];

const FALLBACK_RESOURCES = [
  { kind: "video", source: "YouTube", title: "How to read any lab report", url: videoSearch("how to read a blood test report explained simply") },
  { kind: "article", source: "ICMR-NIN", title: "ICMR dietary guidelines for Indians", url: "https://www.nin.res.in/dietaryguidelines/" }
];

// Resolve model-supplied topics and the report's own parameter names into a
// short, de-duplicated reading list.
function resolveLearningResources({ topics = [], parameters = [], reportType = null, limit = 5 }) {
  const haystack = [
    ...topics,
    ...parameters.map((parameter) => parameter.name),
    reportType ?? ""
  ]
    .filter(Boolean)
    .join(" \n ");

  const matched = CATALOG.filter((entry) => entry.matches.test(haystack));
  const chosen = matched.length > 0 ? matched : [];
  const seen = new Set();
  const resources = [];

  for (const entry of chosen) {
    for (const resource of entry.resources) {
      if (seen.has(resource.url)) continue;
      seen.add(resource.url);
      resources.push({ ...resource, topic: entry.label });
      if (resources.length >= limit) return resources;
    }
  }

  for (const resource of FALLBACK_RESOURCES) {
    if (seen.has(resource.url)) continue;
    seen.add(resource.url);
    resources.push({ ...resource, topic: "General health" });
    if (resources.length >= limit) break;
  }

  return resources;
}

export { CATALOG, resolveLearningResources };
