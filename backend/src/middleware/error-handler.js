import multer from "multer";
import { ZodError } from "zod";
import { AppError } from "../lib/app-error.js";
const notFoundHandler = (_request, _response, next) => {
  next(new AppError(404, "NOT_FOUND", "The requested resource was not found."));
};
const errorHandler = (error, _request, response, _next) => {
  if (error instanceof AppError) {
    response.status(error.statusCode).json({
      error: {
        code: error.code,
        message: error.message,
        ...error.details === void 0 ? {} : { details: error.details }
      }
    });
    return;
  }
  if (error instanceof ZodError) {
    response.status(400).json({
      error: {
        code: "VALIDATION_ERROR",
        message: "The request contains invalid data.",
        details: error.flatten()
      }
    });
    return;
  }
  if (error instanceof multer.MulterError) {
    const isTooLarge = error.code === "LIMIT_FILE_SIZE";
    response.status(400).json({
      error: {
        code: isTooLarge ? "FILE_TOO_LARGE" : "UPLOAD_ERROR",
        message: isTooLarge ? "Reports must be 10 MB or smaller." : "The report upload could not be accepted."
      }
    });
    return;
  }
  if (error && typeof error === "object" && "name" in error && error.name === "CastError") {
    response.status(400).json({
      error: {
        code: "INVALID_ID",
        message: "The supplied resource identifier is invalid."
      }
    });
    return;
  }
  if (error && typeof error === "object" && "code" in error && error.code === 11e3) {
    response.status(409).json({
      error: {
        code: "CONFLICT",
        message: "A resource with these details already exists."
      }
    });
    return;
  }
  console.error("Unhandled request error", {
    name: error instanceof Error ? error.name : "UnknownError",
    code: error && typeof error === "object" && "code" in error ? String(error.code) : "UNCLASSIFIED"
  });
  response.status(500).json({
    error: {
      code: "INTERNAL_ERROR",
      message: "An unexpected error occurred."
    }
  });
};
export {
  errorHandler,
  notFoundHandler
};
