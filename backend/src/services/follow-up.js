function calculateFollowUpDate(status, parameters, fromDate = /* @__PURE__ */ new Date()) {
  if (status === "Normal") {
    return null;
  }
  const days = status === "Critical" ? 30 : parameters.some((parameter) => /\bhba1c\b/i.test(parameter.name)) ? 90 : 90;
  const followUpDate = new Date(fromDate);
  followUpDate.setUTCDate(followUpDate.getUTCDate() + days);
  return followUpDate;
}
export {
  calculateFollowUpDate
};
