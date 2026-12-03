import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { useRef, useState } from "react";
import { toast } from "sonner";
import {
  AlertTriangle, ArrowLeft, CheckCircle2, ClipboardList, Copy, Download, FileText, Lightbulb,
  Loader2, PenLine, ShieldCheck, Sparkles, Target, XCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScoreRing } from "@/components/cv/ScoreRing";
import { ResumeImport } from "@/components/cv/ResumeImport";
import { JobImport } from "@/components/cv/JobImport";
import { importJobLink } from "@/lib/job.functions";
import { analyzeCv, optimizeCv } from "@/lib/cv.functions";
import { cvInputSchema, findUnsupportedTerms, type Analysis, type KeywordCategory } from "@/lib/cv";
import { downloadResumePdf } from "@/lib/pdf";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CV Match AI — Compare seu currículo com a vaga" },
      { name: "description", content: "Descubra a compatibilidade do seu currículo com a vaga, veja palavras-chave e gere uma versão otimizada para ATS em PDF." },
      { property: "og:title", content: "CV Match AI" },
      { property: "og:description", content: "Compatibilidade currículo × vaga e currículo otimizado para ATS, sem inventar nada." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const CATEGORY: Record<KeywordCategory, string> = {
  tecnica: "Habilidades técnicas",
  comportamental: "Comportamentais",
  ferramenta: "Ferramentas",
  formacao: "Formação",
};

function groupBy(items: Analysis["found"]) {
  const g = new Map<KeywordCategory, string[]>();
  for (const i of items) g.set(i.category, [...(g.get(i.category) ?? []), i.term]);
  return [...g.entries()];
}

function Index() {
  const [job, setJob] = useState("");
  const [resume, setResume] = useState("");
  const [isImporting, setIsImporting] = useState(false);
  const [isImportingJob, setIsImportingJob] = useState(false);
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [optimized, setOptimized] = useState<{ text: string; unsupported: string[] } | null>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const topRef = useRef<HTMLDivElement>(null);

  const analyzeFn = useServerFn(analyzeCv);
  const optimizeFn = useServerFn(optimizeCv);
  const importLinkFn = useServerFn(importJobLink);
  const analyze = useMutation({ mutationFn: analyzeFn });
  const optimize = useMutation({ mutationFn: optimizeFn });

  const view = optimized ? "optimized" : analysis ? "result" : "input";
  const scrollTop = () => topRef.current?.scrollIntoView({ behavior: "smooth" });

  const onAnalyze = async () => {
    const parsed = cvInputSchema.safeParse({ job, resume });
    if (!parsed.success) { toast.error(parsed.error.issues[0]?.message ?? "Verifique os campos."); return; }
    const res = await analyze.mutateAsync({ data: parsed.data }).catch(() => null);
    if (!res) { toast.error("Não foi possível analisar agora. Tente novamente."); return; }
    if (!res.ok) { toast.error(res.error); return; }
    setAnalysis(res.data);
    scrollTop();
  };

  const onOptimize = async () => {
    const res = await optimize.mutateAsync({ data: { job, resume } }).catch(() => null);
    if (!res) { toast.error("Não foi possível gerar agora. Tente novamente."); return; }
    if (!res.ok) { toast.error(res.error); return; }
    setOptimized(res.data);
    scrollTop();
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-hero text-navy-foreground">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-2 font-bold">
            <span className="flex size-8 items-center justify-center rounded-lg bg-primary"><Target className="size-4" /></span>
            CV Match AI
          </div>
          <span className="hidden items-center gap-1.5 text-xs text-navy-foreground/80 sm:flex">
            <ShieldCheck className="size-4" /> Nada é inventado no seu currículo
          </span>
        </div>
        {view === "input" && (
          <div className="mx-auto max-w-6xl px-4 pb-16 pt-8 sm:px-6 sm:pt-14">
            <Badge className="mb-4 border-navy-foreground/20 bg-navy-foreground/10 text-navy-foreground">Para qualquer profissão</Badge>
            <h1 className="max-w-3xl text-3xl font-extrabold leading-tight sm:text-5xl">
              Seu currículo está pronto para <span className="text-accent">esta vaga</span>?
            </h1>
            <p className="mt-4 max-w-2xl text-base text-navy-foreground/80 sm:text-lg">
              Compare seu currículo com a descrição da vaga, descubra o percentual de compatibilidade e gere uma versão otimizada para sistemas ATS — usando somente as informações que você já tem.
            </p>
            <Button size="lg" className="mt-8 shadow-elegant" onClick={() => formRef.current?.scrollIntoView({ behavior: "smooth" })}>
              <Sparkles /> Analisar meu currículo
            </Button>
            <div className="mt-12 grid gap-4 sm:grid-cols-3">
              {[
                [ClipboardList, "1. Cole a vaga e o currículo", "Basta copiar e colar os textos."],
                [Target, "2. Veja a compatibilidade", "Percentual, palavras-chave e sugestões."],
                [FileText, "3. Baixe o currículo otimizado", "PDF simples, legível por sistemas ATS."],
              ].map(([Icon, t, d]) => {
                const I = Icon as typeof Target;
                return (
                  <div key={t as string} className="rounded-xl border border-navy-foreground/15 bg-navy-foreground/5 p-4">
                    <I className="mb-2 size-5 text-accent" />
                    <p className="font-semibold">{t as string}</p>
                    <p className="text-sm text-navy-foreground/70">{d as string}</p>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </header>

      <main ref={topRef} className="mx-auto max-w-6xl scroll-mt-4 px-4 py-8 sm:px-6 sm:py-12">
        {view === "input" && (
          <div ref={formRef} className="scroll-mt-6">
            <h2 className="mb-1 text-2xl font-bold">Comece a análise</h2>
            <p className="mb-6 text-muted-foreground">Cole os textos completos para um resultado mais preciso.</p>
            <div className="grid gap-6 lg:grid-cols-2">
              <Field id="job" label="Descrição da vaga" placeholder="Cole aqui a descrição completa da vaga: responsabilidades, requisitos, diferenciais..." value={job} onChange={setJob} disabled={isImportingJob}>
                <JobImport onImport={setJob} onBusyChange={setIsImportingJob} importLink={(url) => importLinkFn({ data: { url } })} />
              </Field>
              <Field id="resume" label="Seu currículo" placeholder="Cole aqui o texto do seu currículo: resumo, experiências, formação, habilidades, contatos..." value={resume} onChange={setResume} disabled={isImporting}>
                <ResumeImport onImport={setResume} onBusyChange={setIsImporting} />
              </Field>
            </div>
            <div className="mt-6 flex justify-end">
              <Button size="lg" className="w-full shadow-elegant sm:w-auto" onClick={onAnalyze} disabled={analyze.isPending || isImporting || isImportingJob}>
                {analyze.isPending ? <><Loader2 className="animate-spin" /> Analisando...</> : <><Sparkles /> Analisar</>}
              </Button>
            </div>
          </div>
        )}

        {view === "result" && analysis && (
          <div className="space-y-6">
            <Button variant="ghost" onClick={() => setAnalysis(null)}><ArrowLeft /> Editar textos</Button>
            <h2 className="text-2xl font-bold sm:text-3xl">Resultado da análise</h2>
            <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
              <Card>
                <CardContent className="flex flex-col items-center gap-4 pt-6 text-center">
                  <ScoreRing score={analysis.score} />
                  <p className="text-sm text-muted-foreground">{analysis.summary}</p>
                </CardContent>
              </Card>
              <div className="grid gap-6 md:grid-cols-2">
                <KeywordCard title="Palavras-chave encontradas" icon={<CheckCircle2 className="size-5 text-success" />} items={analysis.found} found />
                <KeywordCard title="Palavras-chave ausentes" icon={<XCircle className="size-5 text-destructive" />} items={analysis.missing} />
              </div>
            </div>
            {analysis.strengths.length > 0 && <Card>
              <CardHeader><CardTitle className="flex items-center gap-2"><CheckCircle2 className="size-5 text-success" />Pontos fortes</CardTitle></CardHeader>
              <CardContent><ul className="list-disc space-y-2 pl-5 text-sm">{analysis.strengths.map((strength, index) => <li key={index}>{strength}</li>)}</ul></CardContent>
            </Card>}
            <Card>
              <CardHeader><CardTitle className="flex items-center gap-2"><Lightbulb className="size-5 text-primary" /> Sugestões de melhoria</CardTitle></CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {analysis.suggestions.map((s, i) => (
                    <li key={i} className="flex flex-col gap-2 rounded-lg border p-3 sm:flex-row sm:items-start">
                      <Badge variant={s.kind === "reescrita" ? "default" : "outline"} className="w-fit shrink-0">
                        {s.kind === "reescrita" ? "Reescrita" : "Lacuna"}
                      </Badge>
                      <span className="min-w-0 text-sm">{s.text}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xs text-muted-foreground">
                  <strong>Lacuna</strong>: algo que a vaga pede e não está no seu currículo. Inclua apenas se for verdade.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-hero text-navy-foreground">
              <CardContent className="flex flex-col items-start gap-4 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-lg font-bold">Gerar currículo otimizado para ATS</p>
                  <p className="text-sm text-navy-foreground/75">Reorganizamos e reescrevemos o seu conteúdo, sem acrescentar nada que você não tenha.</p>
                </div>
                <Button size="lg" variant="secondary" className="w-full bg-navy-foreground text-navy hover:bg-navy-foreground/90 sm:w-auto" onClick={onOptimize} disabled={optimize.isPending}>
                  {optimize.isPending ? <><Loader2 className="animate-spin" /> Gerando...</> : <><Sparkles /> Gerar currículo otimizado</>}
                </Button>
              </CardContent>
            </Card>
          </div>
        )}

        {view === "optimized" && optimized && (
          <div className="space-y-6">
            <Button variant="ghost" onClick={() => setOptimized(null)}><ArrowLeft /> Voltar ao resultado</Button>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-2xl font-bold sm:text-3xl">Currículo otimizado</h2>
                <p className="text-muted-foreground">Revise, ajuste se quiser e baixe em PDF.</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button size="lg" variant="outline" onClick={async () => {
                  try { await navigator.clipboard.writeText(optimized.text); toast.success("Currículo copiado."); }
                  catch { toast.error("Não foi possível copiar. Selecione o texto na aba Editar."); }
                }}><Copy />Copiar</Button>
                <Button size="lg" className="shadow-elegant" onClick={() => downloadResumePdf(optimized.text).catch(() => toast.error("Não foi possível baixar o PDF. Tente novamente."))}><Download /> Baixar PDF</Button>
              </div>
            </div>
            {optimized.unsupported.length > 0 ? (
              <div className="flex gap-3 rounded-lg border border-warning/40 bg-warning/10 p-4 text-sm">
                <AlertTriangle className="size-5 shrink-0 text-warning" />
                <div>
                  <p className="font-semibold">Confira estes termos antes de enviar</p>
                  <p className="text-muted-foreground">Eles vieram da vaga e não aparecem no seu currículo original. Remova-os se não correspondem à sua experiência real: {optimized.unsupported.join(", ")}.</p>
                </div>
              </div>
            ) : (
              <div className="flex gap-3 rounded-lg border border-success/40 bg-success/10 p-4 text-sm">
                <ShieldCheck className="size-5 shrink-0 text-success" />
                <p>Verificação concluída: nenhum termo novo da vaga foi adicionado ao seu currículo.</p>
              </div>
            )}
            <Tabs defaultValue="preview">
              <TabsList className="grid w-full grid-cols-3 sm:w-auto sm:inline-grid">
                <TabsTrigger value="preview">Visualizar</TabsTrigger>
                <TabsTrigger value="edit"><PenLine className="size-4" /> Editar</TabsTrigger>
                <TabsTrigger value="compare">Comparar</TabsTrigger>
              </TabsList>
              <TabsContent value="preview"><ResumePreview text={optimized.text} /></TabsContent>
              <TabsContent value="edit">
                <Textarea aria-label="Editar currículo otimizado" className="min-h-[60vh] font-mono text-sm" value={optimized.text}
                  onChange={(e) => setOptimized({ text: e.target.value, unsupported: findUnsupportedTerms(resume, e.target.value, job) })} />
                <p className="mt-2 text-xs text-muted-foreground">Use "## " para títulos de seção e "- " para itens.</p>
              </TabsContent>
              <TabsContent value="compare">
                <div className="grid gap-4 lg:grid-cols-2">
                  <Card><CardHeader><CardTitle className="text-base">Original</CardTitle></CardHeader>
                    <CardContent><pre className="whitespace-pre-wrap break-words font-sans text-sm text-muted-foreground">{resume}</pre></CardContent></Card>
                  <ResumePreview text={optimized.text} />
                </div>
              </TabsContent>
            </Tabs>
          </div>
        )}
      </main>
      <footer className="border-t py-6 text-center text-xs text-muted-foreground">
        CV Match AI · Seus textos não são armazenados.
      </footer>
    </div>
  );
}

function Field(props: { id: string; label: string; placeholder: string; value: string; onChange: (v: string) => void; children?: React.ReactNode; disabled?: boolean }) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <Label htmlFor={props.id} className="text-base font-semibold">{props.label}</Label>
        <span className="text-xs text-muted-foreground">{props.value.length.toLocaleString("pt-BR")} caracteres</span>
      </div>
      {props.children}
      <Textarea id={props.id} placeholder={props.placeholder} value={props.value} onChange={(e) => props.onChange(e.target.value)}
        disabled={props.disabled}
        className="min-h-[280px] resize-y bg-card text-sm shadow-sm sm:min-h-[380px]" />
    </div>
  );
}

function KeywordCard({ title, icon, items, found }: { title: string; icon: React.ReactNode; items: Analysis["found"]; found?: boolean }) {
  return (
    <Card>
      <CardHeader><CardTitle className="flex items-center gap-2 text-base">{icon} {title} <span className="text-muted-foreground">({items.length})</span></CardTitle></CardHeader>
      <CardContent className="space-y-4">
        {items.length === 0 && <p className="text-sm text-muted-foreground">Nenhuma.</p>}
        {groupBy(items).map(([cat, terms]) => (
          <div key={cat}>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{CATEGORY[cat]}</p>
            <div className="flex flex-wrap gap-2">
              {terms.map((t) => (
                <Badge key={t} variant={found ? "default" : "secondary"} className={found ? "" : "bg-muted text-foreground"}>{t}</Badge>
              ))}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function ResumePreview({ text }: { text: string }) {
  const lines = text.split("\n");
  return (
    <Card className="bg-card">
      <CardContent className="space-y-1 p-6 sm:p-10">
        {lines.map((raw, i) => {
          const l = raw.trim();
          if (!l) return <div key={i} className="h-2" />;
          if (i === 0) return <h3 key={i} className="text-2xl font-bold">{l}</h3>;
          if (l.startsWith("## ")) return <h4 key={i} className="mt-4 border-b pb-1 text-sm font-bold uppercase tracking-wide text-secondary">{l.slice(3)}</h4>;
          if (l.startsWith("- ")) return <p key={i} className="pl-4 text-sm before:-ml-3 before:mr-2 before:content-['•']">{l.slice(2)}</p>;
          return <p key={i} className="text-sm">{l}</p>;
        })}
      </CardContent>
    </Card>
  );
}
