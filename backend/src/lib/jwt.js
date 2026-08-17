import { SignJWT, jwtVerify } from "jose";
import { env } from "../config/env.js";
const DEVELOPMENT_JWT_SECRET = "swasthya-development-jwt-secret-change-me";
function secret() {
  const value = env.JWT_SECRET ?? (env.NODE_ENV === "production" ? void 0 : DEVELOPMENT_JWT_SECRET);
  if (!value || value.length < 32) {
    throw new Error("JWT_SECRET must contain at least 32 characters");
  }
  return new TextEncoder().encode(value);
}
async function signAccessToken(claims) {
  return new SignJWT({ role: claims.role }).setProtectedHeader({ alg: "HS256", typ: "JWT" }).setSubject(claims.userId).setIssuedAt().setExpirationTime(env.JWT_EXPIRES_IN).sign(secret());
}
async function verifyAccessToken(token) {
  const { payload } = await jwtVerify(token, secret(), {
    algorithms: ["HS256"]
  });
  if (typeof payload.sub !== "string" || !["patient", "admin", "lab_partner"].includes(String(payload.role))) {
    throw new Error("Token is missing required claims");
  }
  return {
    userId: payload.sub,
    role: payload.role
  };
}
export {
  signAccessToken,
  verifyAccessToken
};
