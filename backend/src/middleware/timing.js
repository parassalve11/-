// Adds a `Server-Timing` header so the latency of the sign-in path — the one
// place with an explicit 1-3 second budget — can be read straight from the
// browser's network panel instead of being guessed at.
function serverTiming(request, response, next) {
  const startedAt = process.hrtime.bigint();

  response.on("close", () => {
    const durationMs = Number(process.hrtime.bigint() - startedAt) / 1e6;
    if (durationMs > 3000) {
      console.warn("Slow request", {
        method: request.method,
        path: request.originalUrl,
        durationMs: Math.round(durationMs)
      });
    }
  });

  const originalWriteHead = response.writeHead.bind(response);
  response.writeHead = (...args) => {
    if (!response.headersSent) {
      const durationMs = Number(process.hrtime.bigint() - startedAt) / 1e6;
      response.setHeader("Server-Timing", `app;dur=${durationMs.toFixed(1)}`);
    }
    return originalWriteHead(...args);
  };

  next();
}

export { serverTiming };
