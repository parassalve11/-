import { pdf as renderPdf } from "pdf-to-img";
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";
import { env } from "../config/env.js";
import { AppError } from "../lib/app-error.js";
function pageText(items) {
  return items.map(
    (item) => item && typeof item === "object" && "str" in item && typeof item.str === "string" ? item.str : ""
  ).filter(Boolean).join(" ");
}
async function prepareDocument(bytes, contentType) {
  if (contentType !== "application/pdf") {
    return {
      embeddedText: null,
      pageImages: [bytes]
    };
  }
  const loadingTask = getDocument({
    data: Uint8Array.from(bytes),
    useSystemFonts: true,
    isEvalSupported: false
  });
  const pdf = await loadingTask.promise;
  if (pdf.numPages > env.OCR_MAX_PDF_PAGES) {
    await pdf.destroy();
    throw new AppError(
      400,
      "PDF_PAGE_LIMIT_EXCEEDED",
      `PDF reports may contain at most ${env.OCR_MAX_PDF_PAGES} pages.`
    );
  }
  const embeddedPages = [];
  for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
    const page = await pdf.getPage(pageNumber);
    const content = await page.getTextContent();
    embeddedPages.push(pageText(content.items));
  }
  const embeddedText = embeddedPages.join("\n\n").trim();
  if (embeddedText.replace(/\s/g, "").length >= 40) {
    await pdf.destroy();
    return {
      embeddedText,
      pageImages: []
    };
  }
  const pageImages = [];
  await pdf.destroy();
  const renderedDocument = await renderPdf(bytes, {
    scale: 2,
    docInitParams: { isEvalSupported: false }
  });
  for await (const pageImage of renderedDocument) {
    pageImages.push(pageImage);
  }
  await renderedDocument.destroy();
  return {
    embeddedText: null,
    pageImages
  };
}
export {
  prepareDocument
};
