import { hashLimsApiKey } from "../lib/lims-credentials.js";
import { AppError } from "../lib/app-error.js";
import { LabPartnerModel } from "../models/LabPartner.js";
async function requireLimsApiKey(request, _response, next) {
  const apiKey = request.header("x-api-key");
  if (!apiKey || apiKey.length < 32 || apiKey.length > 200) {
    return next(new AppError(401, "LIMS_AUTH_REQUIRED", "A valid LIMS API key is required."));
  }
  const partner = await LabPartnerModel.findOne({
    apiKeyHash: hashLimsApiKey(apiKey),
    active: true
  }).select("+apiKeyHash");
  if (!partner) {
    return next(new AppError(401, "INVALID_LIMS_API_KEY", "The LIMS API key is invalid."));
  }
  request.limsPartner = {
    partnerId: partner.id,
    labName: partner.labName,
    subscriptionTier: partner.subscriptionTier,
    webhookConfigured: Boolean(partner.webhookUrl)
  };
  return next();
}
export {
  requireLimsApiKey
};
