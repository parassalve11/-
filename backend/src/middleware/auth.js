import { AppError } from "../lib/app-error.js";
import { verifyAccessToken } from "../lib/jwt.js";
import { UserModel } from "../models/User.js";
async function requireAuth(request, _response, next) {
  const authorization = request.header("authorization");
  if (!authorization?.startsWith("Bearer ")) {
    return next(new AppError(401, "AUTH_REQUIRED", "Authentication is required."));
  }
  let claims;
  try {
    claims = await verifyAccessToken(authorization.slice("Bearer ".length));
  } catch {
    return next(new AppError(401, "INVALID_SESSION", "Your session is invalid or expired."));
  }
  const user = await UserModel.findById(claims.userId).select("_id role consentGiven").lean();
  if (!user || user.role !== claims.role) {
    return next(new AppError(401, "INVALID_SESSION", "Your session is no longer valid."));
  }
  request.auth = {
    userId: String(user._id),
    role: user.role,
    consentGiven: user.consentGiven
  };
  return next();
}
function requireRole(...allowedRoles) {
  return (request, _response, next) => {
    if (!request.auth || !allowedRoles.includes(request.auth.role)) {
      return next(new AppError(403, "FORBIDDEN", "You do not have permission for this action."));
    }
    return next();
  };
}
function requireConsent(request, _response, next) {
  if (!request.auth?.consentGiven) {
    return next(
      new AppError(
        403,
        "CONSENT_REQUIRED",
        "Consent to AI-based health-report analysis is required before uploading a report."
      )
    );
  }
  return next();
}
export {
  requireAuth,
  requireConsent,
  requireRole
};
