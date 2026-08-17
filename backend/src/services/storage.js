import path from "node:path";
import { UTApi, UTFile } from "uploadthing/server";

import { env } from "../config/env.js";
import { AppError } from "../lib/app-error.js";
import { ALLOWED_REPORT_MIME_TYPES } from "../shared/index.js";

class UploadThingStorageService {
  constructor() {
    if (!env.UPLOADTHING_TOKEN) {
      throw new AppError(
        503,
        "STORAGE_NOT_CONFIGURED",
        "Add UPLOADTHING_TOKEN to backend/.env before uploading files.",
      );
    }

    this.client = new UTApi({ token: env.UPLOADTHING_TOKEN });
  }

  async store(key, bytes, contentType, _userId) {
    const file = new UTFile([bytes], path.basename(key), {
      type: contentType,
      customId: key,
    });
    const result = await this.client.uploadFiles(file, {
      acl: "private",
      contentDisposition: "attachment",
    });

    if (result.error || !result.data) {
      throw new AppError(
        502,
        "UPLOADTHING_UPLOAD_FAILED",
        result.error?.message ?? "UploadThing could not store the file.",
      );
    }

    return {
      key: result.data.key,
      url: result.data.ufsUrl,
      contentType,
      sizeBytes: result.data.size,
    };
  }

  async read(key, expectedContentType) {
    const { ufsUrl } = await this.client.generateSignedURL(key, {
      expiresIn: env.UPLOADTHING_FILE_URL_TTL_SECONDS,
    });
    const response = await fetch(ufsUrl);

    if (!response.ok) {
      throw new AppError(
        502,
        "UPLOADTHING_DOWNLOAD_FAILED",
        "The stored report could not be downloaded from UploadThing.",
      );
    }

    const responseType = response.headers.get("content-type")?.split(";")[0];
    const contentType = ALLOWED_REPORT_MIME_TYPES.includes(responseType)
      ? responseType
      : expectedContentType;

    if (!ALLOWED_REPORT_MIME_TYPES.includes(contentType)) {
      throw new AppError(400, "UNSUPPORTED_FILE_TYPE", "The stored report type is unsupported.");
    }

    return {
      bytes: new Uint8Array(await response.arrayBuffer()),
      contentType,
    };
  }
}

let storageService;

export function getStorageService() {
  storageService ??= new UploadThingStorageService();
  return storageService;
}

export function setStorageServiceForTests(service) {
  if (env.NODE_ENV !== "test") throw new Error("Storage injection is test-only");
  storageService = service;
}
