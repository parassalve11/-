import { createHash } from "node:crypto";
import { encryptPii } from "../lib/pii-crypto.js";
import { AuditLogModel } from "../models/AuditLog.js";
function limitedSnapshot(value) {
  const serialized = JSON.stringify(value);
  return serialized.length > 1e5 ? `${serialized.slice(0, 1e5)}\u2026[truncated]` : serialized;
}
async function createAuditEvent(input) {
  const requestHash = createHash("sha256").update(input.requestInput).digest("hex");
  await AuditLogModel.create({
    reportId: input.reportId,
    action: input.action,
    requestHash,
    provider: input.provider,
    model: input.model ?? null,
    outcome: input.outcome,
    responseSnapshotEncrypted: encryptPii(limitedSnapshot(input.responseSnapshot))
  });
}
export {
  createAuditEvent
};
