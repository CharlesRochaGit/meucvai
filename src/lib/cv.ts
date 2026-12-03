import { z } from "zod";

export const cvInputSchema = z.object({
  job: z.string().trim().min(80, "A descrição da vaga está muito curta.").max(20000),
  resume: z.string().trim().min(150, "O currículo está muito curto.").max(30000),
});
export type CvInput = z.infer<typeof cvInputSchema>;

export type KeywordCategory = "tecnica" | "comportamental" | "ferramenta" | "formacao";

export interface Analysis {
  score: number;
  summary: string;
  strengths: string[];
  found: { term: string; category: KeywordCategory }[];
  missing: { term: string; category: KeywordCategory }[];
  suggestions: { kind: "reescrita" | "lacuna"; text: string }[];
}

export type Result<T> = { ok: true; data: T } | { ok: false; error: string };

export const analysisOutputSchema = z.object({
  score: z.number().int().min(0).max(100),
  summary: z.string().min(1),
  strengths: z.array(z.string().min(1)),
  found: z.array(z.object({ term: z.string(), category: z.enum(["tecnica", "comportamental", "ferramenta", "formacao"]) })),
  missing: z.array(z.object({ term: z.string(), category: z.enum(["tecnica", "comportamental", "ferramenta", "formacao"]) })),
  suggestions: z.array(z.object({ kind: z.enum(["reescrita", "lacuna"]), text: z.string() })),
});

const STOP = new Set(
  "para com como mais pela pelo pelos pelas entre sobre desde onde quando também muito muitos muitas este esta estes estas esse essa isso aqui todo toda todos todas sendo será cada qual quais their with from that this have will your about into".split(
    " ",
  ),
);

export function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function words(text: string): Set<string> {
  const out = new Set<string>();
  for (const w of normalize(text).match(/[a-z0-9+#.]{4,}/g) ?? []) {
    const clean = w.replace(/\.+$/, "");
    if (clean.length >= 4 && !STOP.has(clean)) out.add(clean);
  }
  return out;
}

/**
 * Terms that appear in the optimized resume and in the job description but not in
 * the original resume: the likely signs of something copied from the job and not true.
 */
export function findUnsupportedTerms(original: string, optimized: string, job: string): string[] {
  const orig = words(original);
  const jobWords = words(job);
  const result: string[] = [];
  for (const w of words(optimized)) {
    if (!orig.has(w) && jobWords.has(w)) result.push(w);
  }
  return result.sort();
}
