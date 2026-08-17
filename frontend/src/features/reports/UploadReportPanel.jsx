import { Camera, Check, FileText, FileUp, Loader2, ScanLine, ShieldCheck, Sparkles } from "lucide-react";
import { useRef } from "react";

import { formatBytes } from "./report-ui";

const ACCEPTED_TYPES = new Set(["application/pdf", "image/jpeg", "image/png"]);
const MAX_FILE_SIZE = 10 * 1024 * 1024;
const stages = [
  { icon: FileUp, label: "Uploading securely", note: "Encrypted transfer to storage", threshold: 20 },
  { icon: ScanLine, label: "Reading the report", note: "OCR extracting text & tables", threshold: 45 },
  { icon: FileText, label: "Structuring parameters", note: "Values, units, reference ranges", threshold: 70 },
  { icon: Sparkles, label: "Preparing explanation", note: "6-system guidance in plain language", threshold: 100 },
];

function UploadReportPanel({ file, isUploading, progress, error, onFileChange, onStart }) {
  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);
  const started = Boolean(file) || isUploading || progress > 0;
  const localWarning = file && !ACCEPTED_TYPES.has(file.type) ? "Choose a PDF, JPEG, or PNG file." : file && file.size > MAX_FILE_SIZE ? "This file is larger than 10 MB." : "";

  function chooseFile(candidate) {
    if (!candidate) return;
    onFileChange(candidate);
    if (ACCEPTED_TYPES.has(candidate.type) && candidate.size <= MAX_FILE_SIZE) onStart(candidate);
  }

  if (!started) {
    return <div className="px-5">
      <button className="tap w-full rounded-3xl border-2 border-dashed border-primary/35 bg-primary-soft/50 px-5 py-9 text-center" onClick={() => fileInputRef.current?.click()} type="button">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-primary text-primary-foreground"><FileUp className="h-6 w-6" /></span>
        <span className="mt-4 block text-[15px] font-extrabold">Choose a file</span><span className="mt-1 block text-[12.5px] text-muted-foreground">Pick the PDF your lab emailed you</span>
      </button>
      <input ref={fileInputRef} accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png" className="sr-only" onChange={(event) => chooseFile(event.target.files?.[0])} type="file" />
      <button className="tap mt-3 flex w-full items-center gap-3 rounded-3xl border border-border bg-card p-4 text-left shadow-card" onClick={() => cameraInputRef.current?.click()} type="button">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-accent-soft text-accent"><Camera className="h-5 w-5" /></span><span className="min-w-0"><span className="block text-[14.5px] font-bold">Scan with camera</span><span className="block text-[12px] text-muted-foreground">Hold the printed report flat in good light</span></span>
      </button>
      <input ref={cameraInputRef} accept="image/jpeg,image/png" capture="environment" className="sr-only" onChange={(event) => chooseFile(event.target.files?.[0])} type="file" />
      <div className="mt-6 rounded-3xl border border-border bg-muted p-4"><p className="flex items-center gap-2 text-[12.5px] font-extrabold"><ShieldCheck className="h-4 w-4 text-primary" /> Before you upload</p><ul className="mt-2 space-y-1.5 text-[12px] leading-relaxed text-muted-foreground"><li>• Make sure the parameter table and units are fully visible.</li><li>• Your file is stored encrypted and only you can open it.</li><li>• Nothing here is a prescription — a doctor still decides treatment.</li></ul></div>
      {error && <p className="mt-4 rounded-2xl bg-destructive-soft p-3 text-[12px] text-destructive" role="alert">{error}</p>}
    </div>;
  }

  return <div className="px-5">
    <div className="rounded-3xl border border-border bg-card p-5 shadow-card"><div className="flex items-center gap-3"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-primary-soft text-primary"><FileText className="h-5 w-5" /></span><div className="min-w-0"><p className="truncate text-[14.5px] font-bold">{file?.name ?? "Secure report"}</p><p className="text-[12px] text-muted-foreground">{file ? formatBytes(file.size) : "Preparing file"} · Encrypted</p></div></div><div className="mt-4 h-2 overflow-hidden rounded-full bg-primary-soft"><div className="h-full rounded-full bg-primary transition-[width]" style={{ width: `${progress}%` }} /></div><p className="mt-2 text-[12px] font-semibold text-muted-foreground">{isUploading ? `${progress}% complete` : "Waiting for secure analysis"}</p></div>
    <ul className="mt-4 space-y-2">{stages.map(({ icon: Icon, label, note, threshold }, index) => { const done = progress >= threshold; const previous = index === 0 ? 0 : stages[index - 1].threshold; const active = isUploading && progress >= previous && progress < threshold; return <li className={`flex items-center gap-3 rounded-2xl border p-3.5 ${done ? "border-success/25 bg-success-soft" : active ? "border-primary/30 bg-primary-soft" : "border-border bg-card"}`} key={label}><span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full ${done ? "bg-success text-success-foreground" : active ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>{done ? <Check className="h-4 w-4" strokeWidth={3} /> : active ? <Loader2 className="h-4 w-4 animate-spin" /> : <Icon className="h-4 w-4" />}</span><span className="min-w-0"><span className="block truncate text-[13.5px] font-bold">{label}</span><span className="block truncate text-[11.5px] text-muted-foreground">{note}</span></span></li>; })}</ul>
    {(error || localWarning) && <p className="mt-4 rounded-2xl bg-destructive-soft p-3 text-[12px] text-destructive" role="alert">{error || localWarning}</p>}
  </div>;
}

export { UploadReportPanel };
