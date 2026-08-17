const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api";
class ApiError extends Error {
  constructor(status, code, message, details) {
    super(message);
    this.status = status;
    this.code = code;
    this.details = details;
    this.name = "ApiError";
  }
  status;
  code;
  details;
}
async function apiRequest(path, options = {}) {
  const headers = new Headers(options.headers);
  if (options.token) {
    headers.set("Authorization", `Bearer ${options.token}`);
  }
  let body = options.body;
  if (body && !(body instanceof FormData) && !(body instanceof URLSearchParams)) {
    headers.set("Content-Type", "application/json");
    body = JSON.stringify(body);
  }
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
    body
  });
  const responseBody = await response.json().catch(() => ({}));
  if (!response.ok) {
    const apiError = responseBody.error;
    throw new ApiError(
      response.status,
      apiError?.code ?? "REQUEST_FAILED",
      apiError?.message ?? "The request could not be completed.",
      apiError?.details
    );
  }
  return responseBody;
}
function uploadReportFile(file, token, onProgress) {
  return new Promise((resolve, reject) => {
    const request = new XMLHttpRequest();
    const body = new FormData();
    body.append("file", file);
    request.open("POST", `${API_BASE_URL}/reports/upload`);
    request.setRequestHeader("Authorization", `Bearer ${token}`);
    request.responseType = "json";
    request.upload.addEventListener("progress", (event) => {
      if (event.lengthComputable) {
        onProgress(Math.min(100, Math.round(event.loaded / event.total * 100)));
      }
    });
    request.addEventListener("load", () => {
      const response = request.response ?? {};
      if (request.status >= 200 && request.status < 300) {
        onProgress(100);
        resolve(response);
        return;
      }
      const error = response.error;
      reject(
        new ApiError(
          request.status,
          error?.code ?? "UPLOAD_FAILED",
          error?.message ?? "The report could not be uploaded.",
          error?.details
        )
      );
    });
    request.addEventListener("error", () => {
      reject(new ApiError(0, "NETWORK_ERROR", "The upload could not reach the server."));
    });
    request.send(body);
  });
}
async function downloadApiFile(path, token) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new ApiError(
      response.status,
      body.error?.code ?? "DOWNLOAD_FAILED",
      body.error?.message ?? "The file could not be downloaded.",
      body.error?.details
    );
  }
  const disposition = response.headers.get("content-disposition");
  const filename = disposition?.match(/filename="([^"]+)"/)?.[1] ?? "swasthya-reports.csv";
  const url = URL.createObjectURL(await response.blob());
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
export {
  ApiError,
  apiRequest,
  downloadApiFile,
  uploadReportFile
};
