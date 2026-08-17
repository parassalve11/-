import { createCanvas } from "@napi-rs/canvas";
import { createWorker } from "tesseract.js";
const canvas = createCanvas(1200, 500);
const context = canvas.getContext("2d");
context.fillStyle = "#ffffff";
context.fillRect(0, 0, canvas.width, canvas.height);
context.fillStyle = "#000000";
context.font = "bold 52px Arial";
context.fillText("SYNTHETIC PATHOLOGY REPORT", 50, 90);
context.font = "44px Arial";
context.fillText("Glucose 430 mg/dL", 50, 190);
context.fillText("Reference range 70 - 99", 50, 270);
const worker = await createWorker("eng");
try {
  const result = await worker.recognize(canvas.toBuffer("image/png"));
  if (!/glucose/i.test(result.data.text) || !/430/.test(result.data.text)) {
    throw new Error("Tesseract did not recover the expected synthetic report values");
  }
  console.info("Tesseract synthetic pathology report smoke test passed.");
} finally {
  await worker.terminate();
}
