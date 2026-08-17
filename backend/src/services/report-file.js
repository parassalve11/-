import { ALLOWED_REPORT_MIME_TYPES } from "../shared/index.js";
import { AppError } from "../lib/app-error.js";
import { MAX_REPORT_SIZE_BYTES } from "../middleware/report-upload.js";
const PNG_SIGNATURE = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
function detectReportMimeType(bytes) {
  const buffer = Buffer.from(bytes);
  if (buffer.length >= 5 && buffer.subarray(0, 5).toString("ascii") === "%PDF-") {
    return "application/pdf";
  }
  if (buffer.length >= 3 && buffer[0] === 255 && buffer[1] === 216 && buffer[2] === 255) {
    return "image/jpeg";
  }
  if (buffer.length >= PNG_SIGNATURE.length && buffer.subarray(0, 8).equals(PNG_SIGNATURE)) {
    return "image/png";
  }
  return null;
}
function validateReportBytes(bytes, declaredMimeType) {
  if (bytes.byteLength === 0) {
    throw new AppError(400, "EMPTY_FILE", "The uploaded report is empty.");
  }
  if (bytes.byteLength > MAX_REPORT_SIZE_BYTES) {
    throw new AppError(400, "FILE_TOO_LARGE", "Reports must be 10 MB or smaller.");
  }
  const detectedMimeType = detectReportMimeType(bytes);
  if (!detectedMimeType || detectedMimeType !== declaredMimeType) {
    throw new AppError(
      400,
      "FILE_SIGNATURE_MISMATCH",
      "The file contents do not match an accepted PDF, JPEG, or PNG format."
    );
  }
  return detectedMimeType;
}
function validateReportMetadata(mimeType, sizeBytes) {
  if (!ALLOWED_REPORT_MIME_TYPES.includes(mimeType)) {
    throw new AppError(
      400,
      "UNSUPPORTED_FILE_TYPE",
      "Only PDF, JPEG, and PNG pathology reports are accepted."
    );
  }
  if (!Number.isInteger(sizeBytes) || sizeBytes < 1 || sizeBytes > MAX_REPORT_SIZE_BYTES) {
    throw new AppError(400, "INVALID_FILE_SIZE", "Report size must be between 1 byte and 10 MB.");
  }
  return mimeType;
}
function extensionForMimeType(mimeType) {
  return {
    "application/pdf": "pdf",
    "image/jpeg": "jpg",
    "image/png": "png"
  }[mimeType];
}
export {
  detectReportMimeType,
  extensionForMimeType,
  validateReportBytes,
  validateReportMetadata
};
