import vision from "@google-cloud/vision";
import { createWorker } from "tesseract.js";
import { env } from "../config/env.js";
import { AppError } from "../lib/app-error.js";
import { createAuditEvent } from "./audit.js";
import { prepareDocument } from "./document-preparation.js";
class GoogleVisionOcrProvider {
  name = "google-vision";
  model = "document-text-detection";
  client = new vision.ImageAnnotatorClient({
    ...env.GOOGLE_CLOUD_PROJECT_ID ? { projectId: env.GOOGLE_CLOUD_PROJECT_ID } : {}
  });
  async extract(pageImages) {
    const pageTexts = [];
    for (const image of pageImages) {
      const [result] = await this.client.documentTextDetection({
        image: { content: Buffer.from(image) }
      });
      const text = result.fullTextAnnotation?.text ?? result.textAnnotations?.[0]?.description ?? "";
      pageTexts.push(text);
    }
    return pageTexts.join("\n\n").trim();
  }
}
class TesseractOcrProvider {
  name = "tesseract";
  model = "tesseract-eng";
  workerPromise = null;
  queue = Promise.resolve();
  getWorker() {
    this.workerPromise ??= createWorker("eng");
    return this.workerPromise;
  }
  async extract(pageImages) {
    const run = this.queue.then(async () => {
      const worker = await this.getWorker();
      const pageTexts = [];
      for (const image of pageImages) {
        const result = await worker.recognize(Buffer.from(image));
        pageTexts.push(result.data.text);
      }
      return pageTexts.join("\n\n").trim();
    });
    this.queue = run.catch(() => void 0);
    return run;
  }
  async terminate() {
    if (this.workerPromise) {
      const worker = await this.workerPromise;
      await worker.terminate();
      this.workerPromise = null;
    }
  }
}
class MockOcrProvider {
  name = "mock-ocr";
  model = "synthetic-text";
  async extract(pageImages) {
    return pageImages.map((image) => Buffer.from(image).toString("utf8")).join("\n\n").trim();
  }
}
function configuredProviders() {
  if (env.OCR_PROVIDER === "mock") {
    if (env.NODE_ENV === "production") {
      throw new Error("Mock OCR cannot run in production");
    }
    return [new MockOcrProvider()];
  }
  if (env.OCR_PROVIDER === "tesseract") {
    return [new TesseractOcrProvider()];
  }
  if (env.OCR_PROVIDER === "google") {
    return [new GoogleVisionOcrProvider(), new TesseractOcrProvider()];
  }
  const googleConfigured = Boolean(
    env.GOOGLE_APPLICATION_CREDENTIALS || env.GOOGLE_CLOUD_PROJECT_ID
  );
  return googleConfigured ? [new GoogleVisionOcrProvider(), new TesseractOcrProvider()] : [new TesseractOcrProvider()];
}
class OcrService {
  constructor(providers = configuredProviders(), auditWriter = createAuditEvent) {
    this.providers = providers;
    this.auditWriter = auditWriter;
  }
  providers;
  auditWriter;
  async extract(reportId, bytes, contentType) {
    const prepared = await prepareDocument(bytes, contentType);
    if (prepared.embeddedText) {
      await this.auditWriter({
        reportId,
        action: "OCR_EXTRACTION",
        requestInput: bytes,
        provider: "pdf-text-layer",
        model: "pdfjs",
        outcome: "success",
        responseSnapshot: { text: prepared.embeddedText }
      });
      return {
        text: prepared.embeddedText,
        provider: "pdf-text-layer",
        model: "pdfjs"
      };
    }
    for (const [index, provider] of this.providers.entries()) {
      try {
        const text = await provider.extract(prepared.pageImages);
        if (text.replace(/\s/g, "").length < 10) {
          throw new Error("OCR returned insufficient text");
        }
        await this.auditWriter({
          reportId,
          action: "OCR_EXTRACTION",
          requestInput: bytes,
          provider: provider.name,
          model: provider.model,
          outcome: "success",
          responseSnapshot: { text }
        });
        return { text, provider: provider.name, model: provider.model };
      } catch (error) {
        await this.auditWriter({
          reportId,
          action: "OCR_EXTRACTION",
          requestInput: bytes,
          provider: provider.name,
          model: provider.model,
          outcome: "failure",
          responseSnapshot: {
            errorName: error instanceof Error ? error.name : "UnknownError"
          }
        });
        if (index === this.providers.length - 1) {
          throw new AppError(
            502,
            "OCR_EXTRACTION_FAILED",
            "The report text could not be extracted."
          );
        }
      }
    }
    throw new AppError(502, "OCR_EXTRACTION_FAILED", "The report text could not be extracted.");
  }
  async terminate() {
    await Promise.all(this.providers.map((provider) => provider.terminate?.()));
  }
}
let ocrService;
function getOcrService() {
  ocrService ??= new OcrService();
  return ocrService;
}
function setOcrServiceForTests(service) {
  if (env.NODE_ENV !== "test") throw new Error("OCR injection is test-only");
  ocrService = service;
}
async function stopOcrService() {
  await ocrService?.terminate();
  ocrService = void 0;
}
export {
  OcrService,
  getOcrService,
  setOcrServiceForTests,
  stopOcrService
};
