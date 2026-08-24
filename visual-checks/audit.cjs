const { chromium } = require("playwright");
const path = require("node:path");

const BASE_URL = "http://127.0.0.1:3050";
const OUT_DIR = path.resolve(__dirname);
const CHROME_PATH = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

const loginViewports = [
  { width: 320, height: 568 },
  { width: 375, height: 812 },
  { width: 768, height: 900 },
  { width: 1024, height: 768 },
  { width: 1366, height: 768 },
];

const patientViewports = [
  { width: 375, height: 812 },
  { width: 1366, height: 768 },
];

const patient = {
  id: "visual-patient-1",
  role: "patient",
  name: "Aarav Kulkarni",
  age: 36,
  gender: "male",
  phoneMasked: "+91 ••••• 43210",
  consentGiven: true,
  consentTimestamp: "2026-08-01T09:30:00.000Z",
  createdAt: "2026-08-01T09:30:00.000Z",
};

const reports = [
  {
    id: "report-critical",
    reportType: "HbA1c & Diabetes Panel",
    processingStatus: "completed",
    aiStatus: "critical",
    hasCriticalValues: true,
    nextFollowUpDate: "2026-09-18T00:00:00.000Z",
    createdAt: "2026-08-20T08:15:00.000Z",
  },
  {
    id: "report-cbc",
    reportType: "Complete Blood Count",
    processingStatus: "completed",
    aiStatus: "review",
    hasCriticalValues: false,
    nextFollowUpDate: "2026-10-05T00:00:00.000Z",
    createdAt: "2026-08-12T11:20:00.000Z",
  },
  {
    id: "report-thyroid",
    reportType: "Thyroid Profile",
    processingStatus: "completed",
    aiStatus: "normal",
    hasCriticalValues: false,
    createdAt: "2026-07-28T07:45:00.000Z",
  },
];

const completedReport = {
  ...reports[0],
  processingStatus: "completed",
  originalFilename: "aarav-diabetes-panel.pdf",
  parsedData: {
    parameters: [
      { name: "HbA1c", value: "10.8", unit: "%", referenceRange: "4.0–5.6", flag: "critical" },
      { name: "Fasting glucose", value: "186", unit: "mg/dL", referenceRange: "70–99", flag: "high" },
      { name: "Estimated average glucose", value: "263", unit: "mg/dL", referenceRange: "below 117", flag: "high" },
      { name: "Creatinine", value: "0.9", unit: "mg/dL", referenceRange: "0.7–1.3", flag: "normal" },
    ],
  },
  aiSummary: {
    status: "critical",
    explanation: "Your long-term and fasting blood sugar values are much higher than the usual range. Please arrange prompt medical care and take the original report with you.",
    pathyGuidance: {
      allopathy: "A clinician should review these results promptly, confirm the findings, and decide the next steps using your full history.",
      ayurveda: "Keep meals regular and favour balanced, minimally processed foods while following your doctor's care plan.",
      naturopathy: "Gentle daily movement, sleep consistency, and hydration can support wellbeing alongside medical care.",
      unani: "Maintain a consistent routine and discuss any traditional practices with your treating clinician.",
      siddha: "Use lifestyle guidance only as supportive care and avoid changing prescribed treatment without a clinician.",
      homeopathy: "Do not delay evidence-based assessment for these values; supportive choices should be discussed with your clinician.",
    },
  },
};

async function installPatientState(context, currentPatient = patient) {
  await context.addInitScript(({ patient: sessionPatient }) => {
    localStorage.setItem("swasthya.session", JSON.stringify({ token: "visual-token", user: sessionPatient }));
  }, { patient: currentPatient });
  await context.route("**/api/**", async (route) => {
    const url = new URL(route.request().url());
    const headers = {
      "access-control-allow-origin": "*",
      "access-control-allow-headers": "authorization, content-type",
      "content-type": "application/json",
    };
    if (route.request().method() === "OPTIONS") {
      await route.fulfill({ status: 204, headers, body: "" });
    } else if (url.pathname.endsWith("/api/users/me")) {
      await route.fulfill({ status: 200, headers, body: JSON.stringify({ user: currentPatient }) });
    } else if (url.pathname.endsWith("/api/reports/report-critical")) {
      await route.fulfill({ status: 200, headers, body: JSON.stringify({ report: completedReport }) });
    } else if (url.pathname.endsWith("/api/reports")) {
      await route.fulfill({ status: 200, headers, body: JSON.stringify({ reports }) });
    } else if (url.pathname.endsWith("/api/chat")) {
      await route.fulfill({ status: 200, headers, body: JSON.stringify({ reply: "This is a visual-test response." }) });
    } else {
      await route.fulfill({ status: 404, headers, body: JSON.stringify({ error: { message: `Unhandled visual mock: ${url.pathname}` } }) });
    }
  });
}

function summarizeConsole(entry) {
  return `${entry.type()}: ${entry.text()}`;
}

async function inspect(page) {
  return page.evaluate(() => {
    const root = document.documentElement;
    const body = document.body;
    const viewport = { width: window.innerWidth, height: window.innerHeight };
    const candidates = [...document.querySelectorAll("body *")]
      .filter((element) => {
        const style = getComputedStyle(element);
        const rect = element.getBoundingClientRect();
        return style.display !== "none" && style.visibility !== "hidden" && rect.width > 0 && rect.height > 0;
      })
      .map((element) => {
        const rect = element.getBoundingClientRect();
        return {
          tag: element.tagName.toLowerCase(),
          id: element.id || null,
          className: typeof element.className === "string" ? element.className.slice(0, 180) : null,
          text: (element.textContent || "").trim().replace(/\s+/g, " ").slice(0, 90),
          left: Math.round(rect.left * 10) / 10,
          right: Math.round(rect.right * 10) / 10,
          top: Math.round(rect.top * 10) / 10,
          bottom: Math.round(rect.bottom * 10) / 10,
          width: Math.round(rect.width * 10) / 10,
          height: Math.round(rect.height * 10) / 10,
        };
      });

    const horizontalOverflow = candidates
      .filter((item) => item.left < -1 || item.right > viewport.width + 1)
      .slice(0, 20);

    const buttons = [...document.querySelectorAll("button")]
      .filter((button) => {
        const style = getComputedStyle(button);
        const rect = button.getBoundingClientRect();
        return style.display !== "none" && style.visibility !== "hidden" && rect.width > 0 && rect.height > 0;
      })
      .map((button) => {
        const rect = button.getBoundingClientRect();
        return {
          text: (button.innerText || button.getAttribute("aria-label") || "").trim().replace(/\s+/g, " ").slice(0, 80),
          width: Math.round(rect.width),
          height: Math.round(rect.height),
          left: Math.round(rect.left),
          top: Math.round(rect.top),
        };
      });

    const navs = [...document.querySelectorAll("nav, aside")].map((element) => {
      const rect = element.getBoundingClientRect();
      return {
        tag: element.tagName.toLowerCase(),
        aria: element.getAttribute("aria-label"),
        display: getComputedStyle(element).display,
        width: Math.round(rect.width),
        height: Math.round(rect.height),
      };
    });

    const shell = document.querySelector(".phone-shell")?.getBoundingClientRect();
    return {
      viewport,
      document: {
        clientWidth: root.clientWidth,
        scrollWidth: Math.max(root.scrollWidth, body.scrollWidth),
        clientHeight: root.clientHeight,
        scrollHeight: Math.max(root.scrollHeight, body.scrollHeight),
      },
      hasHorizontalOverflow: Math.max(root.scrollWidth, body.scrollWidth) > root.clientWidth + 1,
      horizontalOverflow,
      shell: shell ? {
        left: Math.round(shell.left),
        top: Math.round(shell.top),
        width: Math.round(shell.width),
        height: Math.round(shell.height),
      } : null,
      navs,
      buttons,
      bodyText: body.innerText.trim().replace(/\s+/g, " ").slice(0, 250),
    };
  });
}

async function preparePage(context, logs) {
  const page = await context.newPage();
  page.on("console", (entry) => {
    if (["error", "warning"].includes(entry.type())) logs.push(summarizeConsole(entry));
  });
  page.on("pageerror", (error) => logs.push(`pageerror: ${error.message}`));
  return page;
}

async function auditLogin(browser, viewport) {
  const logs = [];
  const context = await browser.newContext({ viewport, deviceScaleFactor: 1 });
  const page = await preparePage(context, logs);
  const response = await page.goto(BASE_URL, { waitUntil: "networkidle", timeout: 30000 });
  await page.locator("h1").waitFor({ state: "visible", timeout: 10000 });
  const metrics = await inspect(page);
  const filename = `login-${viewport.width}x${viewport.height}.png`;
  await page.screenshot({ path: path.join(OUT_DIR, filename), fullPage: false });
  await context.close();
  return { screen: "login", viewport, status: response?.status(), filename, logs, ...metrics };
}

async function auditPatient(browser, viewport) {
  const logs = [];
  const context = await browser.newContext({ viewport, deviceScaleFactor: 1 });
  await installPatientState(context);
  const page = await preparePage(context, logs);
  const response = await page.goto(BASE_URL, { waitUntil: "networkidle", timeout: 30000 });
  await page.getByText("Report history", { exact: true }).waitFor({ state: "visible", timeout: 10000 });
  const metrics = await inspect(page);
  const filename = `patient-home-${viewport.width}x${viewport.height}.png`;
  await page.screenshot({ path: path.join(OUT_DIR, filename), fullPage: false });
  await context.close();
  return { screen: "patient-home", viewport, status: response?.status(), filename, logs, ...metrics };
}

async function auditPatientView(browser, viewport, view) {
  const logs = [];
  const context = await browser.newContext({ viewport, deviceScaleFactor: 1 });
  await installPatientState(context);
  const page = await preparePage(context, logs);
  const response = await page.goto(BASE_URL, { waitUntil: "networkidle", timeout: 30000 });
  await page.getByText("Report history", { exact: true }).waitFor({ state: "visible", timeout: 10000 });

  const headings = {
    upload: "Upload report",
    chat: "Ask Swasthya",
    profile: "Profile",
    detail: "HbA1c & Diabetes Panel",
  };
  if (view === "detail") {
    await page.evaluate(() => {
      const target = [...document.querySelectorAll("button")].find((button) => button.textContent.trim().startsWith("HbA1c & Diabetes Panel"));
      target?.click();
    });
  } else {
    const label = view[0].toUpperCase() + view.slice(1);
    await page.evaluate((targetLabel) => {
      const target = [...document.querySelectorAll("button")].find((button) => {
        const style = getComputedStyle(button);
        return style.display !== "none" && button.textContent.trim() === targetLabel;
      });
      target?.click();
    }, label);
  }
  await page.getByRole("heading", { name: headings[view], exact: true }).waitFor({ state: "visible", timeout: 10000 });
  await page.waitForTimeout(800);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(100);
  const metrics = await inspect(page);
  const filename = `patient-${view}-${viewport.width}x${viewport.height}.png`;
  await page.screenshot({ path: path.join(OUT_DIR, filename), fullPage: false });
  await context.close();
  return { screen: `patient-${view}`, viewport, status: response?.status(), filename, logs, ...metrics };
}

async function auditOnboarding(browser, viewport) {
  const logs = [];
  const context = await browser.newContext({ viewport, deviceScaleFactor: 1 });
  const onboardingPatient = { ...patient, name: "", age: null, gender: null };
  await installPatientState(context, onboardingPatient);
  const page = await preparePage(context, logs);
  const response = await page.goto(BASE_URL, { waitUntil: "networkidle", timeout: 30000 });
  await page.getByRole("heading", { name: "Scan your report", exact: true }).waitFor({ state: "visible", timeout: 10000 });
  const welcomeMetrics = await inspect(page);
  const welcomeFilename = `onboarding-welcome-${viewport.width}x${viewport.height}.png`;
  await page.screenshot({ path: path.join(OUT_DIR, welcomeFilename), fullPage: false });

  await page.getByRole("button", { name: "Skip", exact: true }).click();
  await page.getByRole("heading", { name: "A few details", exact: true }).waitFor({ state: "visible", timeout: 10000 });
  const detailsMetrics = await inspect(page);
  const detailsFilename = `onboarding-details-${viewport.width}x${viewport.height}.png`;
  await page.screenshot({ path: path.join(OUT_DIR, detailsFilename), fullPage: false });
  await context.close();
  return [
    { screen: "onboarding-welcome", viewport, status: response?.status(), filename: welcomeFilename, logs, ...welcomeMetrics },
    { screen: "onboarding-details", viewport, status: response?.status(), filename: detailsFilename, logs, ...detailsMetrics },
  ];
}

(async () => {
  const browser = await chromium.launch({ executablePath: CHROME_PATH, headless: true });
  const results = [];
  try {
    for (const viewport of loginViewports) results.push(await auditLogin(browser, viewport));
    for (const viewport of patientViewports) results.push(await auditPatient(browser, viewport));
    for (const viewport of patientViewports) {
      for (const view of ["upload", "chat", "profile", "detail"]) {
        results.push(await auditPatientView(browser, viewport, view));
      }
    }
    results.push(...await auditOnboarding(browser, { width: 1366, height: 768 }));
  } finally {
    await browser.close();
  }
  process.stdout.write(`${JSON.stringify(results, null, 2)}\n`);
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
