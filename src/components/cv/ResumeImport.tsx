import { useRef, useState } from "react";
import { AlertTriangle, CheckCircle2, Loader2, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { extractResumeText } from "@/lib/resume-import";

export function ResumeImport({ onImport, onBusyChange }: { onImport: (text: string) => void; onBusyChange: (busy: boolean) => void }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [fileName, setFileName] = useState("");
  const [error, setError] = useState("");

  const importFile = async (file: File) => {
    setBusy(true);
    onBusyChange(true);
    setError("");
    try {
      const text = await extractResumeText(file);
      onImport(text);
      setFileName(file.name);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Não foi possível importar o currículo. Tente outro arquivo.");
    } finally {
      setBusy(false);
      onBusyChange(false);
    }
  };

  return (
    <div className="space-y-2">
      <input ref={inputRef} type="file" accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document" className="hidden" aria-label="Selecionar arquivo de currículo" disabled={busy}
        onChange={(event) => {
          const file = event.target.files?.[0];
          event.target.value = "";
          if (file) void importFile(file);
        }} />
      <Button type="button" variant="outline" className="w-full justify-center border-primary/30 text-primary sm:w-auto" disabled={busy} onClick={() => inputRef.current?.click()}>
        {busy ? <Loader2 className="animate-spin" /> : <Upload />}
        {busy ? "Extraindo texto..." : fileName ? "Substituir arquivo" : "Importar PDF ou Word"}
      </Button>
      <div role="status" aria-live="polite" className="min-w-0 text-xs text-muted-foreground">
        {busy ? <p>Extraindo o texto do currículo...</p> : fileName ? (
          <p className="flex items-start gap-1.5"><CheckCircle2 className="size-4 shrink-0 text-success" /><span className="min-w-0 break-words">{fileName} · Texto importado</span></p>
        ) : null}
      </div>
      {error && <p role="alert" className="flex items-start gap-1.5 text-sm text-destructive"><AlertTriangle className="size-4 shrink-0" /><span>{error}</span></p>}
    </div>
  );
}