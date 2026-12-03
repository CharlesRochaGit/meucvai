import { useRef, useState } from "react";
import { Camera, ImagePlus, Link2, Loader2, Type } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { extractJobImages, jobLinkSchema } from "@/lib/job-import";
import type { Result } from "@/lib/cv";

export function JobImport({ onImport, onBusyChange, importLink }: {
  onImport: (text: string) => void;
  onBusyChange: (busy: boolean) => void;
  importLink: (url: string) => Promise<Result<string>>;
}) {
  const [mode, setMode] = useState("text");
  const [url, setUrl] = useState("");
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const galleryRef = useRef<HTMLInputElement>(null);
  const cameraRef = useRef<HTMLInputElement>(null);

  const run = async (action: () => Promise<string>) => {
    setBusy(true); onBusyChange(true); setError(""); setStatus("Importando vaga...");
    try {
      const text = await action();
      onImport(text);
      setStatus("Texto da vaga importado");
    } catch (cause) {
      setStatus("");
      setError(cause instanceof Error ? cause.message : "Não foi possível ler as imagens. Tente novamente com prints nítidos ou cole o texto.");
    } finally { setBusy(false); onBusyChange(false); }
  };

  const selectImages = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);
    event.target.value = "";
    if (files.length) void run(() => extractJobImages(files, setStatus));
  };

  return (
    <div className="min-w-0 space-y-2">
      <Tabs value={mode} onValueChange={(value) => { if (!busy) { setMode(value); setError(""); } }}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="text" disabled={busy} className="gap-1 px-1"><Type className="size-4" />Texto</TabsTrigger>
          <TabsTrigger value="link" disabled={busy} className="gap-1 px-1"><Link2 className="size-4" />Link</TabsTrigger>
          <TabsTrigger value="images" disabled={busy} className="gap-1 px-1"><ImagePlus className="size-4" />Prints</TabsTrigger>
          <TabsTrigger value="camera" disabled={busy} className="gap-1 px-1"><Camera className="size-4" />Foto</TabsTrigger>
        </TabsList>
        <TabsContent value="link" className="space-y-2">
          <Input aria-label="Link da vaga" type="url" placeholder="https://..." value={url} onChange={(event) => setUrl(event.target.value)} disabled={busy} />
          <Button type="button" variant="outline" className="w-full border-primary/30 text-primary sm:w-auto" disabled={busy} onClick={() => {
            const parsed = jobLinkSchema.safeParse({ url });
            if (!parsed.success) { setError(parsed.error.issues[0]?.message ?? "Verifique o link."); return; }
            void run(async () => {
              const result = await importLink(parsed.data.url);
              if (!result.ok) throw new Error(result.error);
              return result.data;
            });
          }}>{busy ? <Loader2 className="animate-spin" /> : <Link2 />}Importar link</Button>
        </TabsContent>
        <TabsContent value="images">
          <Button type="button" variant="outline" className="w-full border-primary/30 text-primary sm:w-auto" disabled={busy} onClick={() => galleryRef.current?.click()}>
            {busy ? <Loader2 className="animate-spin" /> : <ImagePlus />}Selecionar prints
          </Button>
        </TabsContent>
        <TabsContent value="camera">
          <Button type="button" variant="outline" className="w-full border-primary/30 text-primary sm:w-auto" disabled={busy} onClick={() => cameraRef.current?.click()}>
            {busy ? <Loader2 className="animate-spin" /> : <Camera />}Tirar foto
          </Button>
        </TabsContent>
      </Tabs>
      <input ref={galleryRef} type="file" accept="image/jpeg,image/png,image/webp" multiple className="hidden" aria-label="Selecionar prints da vaga" disabled={busy} onChange={selectImages} />
      <input ref={cameraRef} type="file" accept="image/jpeg,image/png,image/webp" capture="environment" className="hidden" aria-label="Fotografar vaga" disabled={busy} onChange={selectImages} />
      {status && <p role="status" aria-live="polite" className="flex items-center gap-1.5 text-xs text-muted-foreground">{busy && <Loader2 className="size-4 animate-spin" />}{status}</p>}
      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
    </div>
  );
}