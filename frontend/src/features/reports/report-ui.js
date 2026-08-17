function formatBytes(bytes) {
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
}
function formatDate(value) {
  return value ? new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  }).format(new Date(value)) : "Not available";
}
function processingStatusStyle(status) {
  return {
    uploaded: "bg-muted text-muted-foreground",
    processing: "bg-primary-soft text-primary",
    completed: "bg-success-soft text-success",
    failed: "bg-destructive-soft text-destructive"
  }[status];
}
function medicalStatusStyle(status) {
  if (status === "Critical" || status === "critical") {
    return "bg-destructive-soft text-destructive";
  }
  if (status === "Borderline" || status === "low" || status === "high") {
    return "bg-warning-soft text-warning-foreground";
  }
  return "bg-success-soft text-success";
}
export {
  formatBytes,
  formatDate,
  medicalStatusStyle,
  processingStatusStyle
};
