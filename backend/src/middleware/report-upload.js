import { ALLOWED_REPORT_MIME_TYPES } from "../shared/index.js";
import multer from "multer";
import { AppError } from "../lib/app-error.js";
const MAX_REPORT_SIZE_BYTES = 10 * 1024 * 1024;
function createReportUpload(fieldLimit) {
  return multer({
    storage: multer.memoryStorage(),
    limits: {
      fileSize: MAX_REPORT_SIZE_BYTES,
      files: 1,
      fields: fieldLimit
    },
    fileFilter: (_request, file, callback) => {
      if (!ALLOWED_REPORT_MIME_TYPES.includes(file.mimetype)) {
        callback(
          new AppError(
            400,
            "UNSUPPORTED_FILE_TYPE",
            "Only PDF, JPEG, and PNG pathology reports are accepted."
          )
        );
        return;
      }
      callback(null, true);
    }
  });
}
const reportUpload = createReportUpload(5);
const limsReportUpload = createReportUpload(2);
export {
  MAX_REPORT_SIZE_BYTES,
  limsReportUpload,
  reportUpload
};
