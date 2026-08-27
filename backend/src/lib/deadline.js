import { AppError } from "./app-error.js";

// OTP send and verify sit directly in the sign-in path, where the product
// target is a 1-3 second round trip. A third-party outage must surface as a
// fast, retryable error rather than hanging until the client gives up.
const DEFAULT_OTP_TIMEOUT_MS = 3000;

function withDeadline(promise, { timeoutMs = DEFAULT_OTP_TIMEOUT_MS, code, message }) {
  let timer;
  const timeout = new Promise((_resolve, reject) => {
    timer = setTimeout(() => reject(new AppError(504, code, message)), timeoutMs);
  });

  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

export { DEFAULT_OTP_TIMEOUT_MS, withDeadline };
