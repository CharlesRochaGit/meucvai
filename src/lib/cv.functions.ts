import { createServerFn } from "@tanstack/react-start";
import { cvInputSchema, findUnsupportedTerms, type Analysis, type Result } from "./cv";
import { friendlyError, runModel } from "./cv.server";

const kw = {
  type: "array",
  items: {
    type: "object",
    additionalProperties: false,
    required: ["term", "category"],
    properties: {
      term: { type: "string" },
      category: { type: "string", enum: ["tecnica", "comportamental", "ferramenta", "formacao"] },
    },
  },
};

const analysisSchema = {
  type: "object",
  additionalProperties: false,
  required: ["score", "summary", "found", "missing", "suggestions"],
  properties: {
    score: { type: "integer", minimum: 0, maximum: 100 },
    summary: { type: "string" },
    found: kw,
    missing: kw,
    suggestions: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["kind", "text"],
        properties: {
          kind: { type: "string", enum: ["reescrita", "lacuna"] },
          text: { type: "string" },
        },
      },
    },
  },
};

const block = (job: string, resume: string) =>
  `<vaga>\n${job}\n</vaga>\n\n<curriculo_original>\n${resume}\n</curriculo_original>`;

export const analyzeCv = createServerFn({ method: "POST" })
  .inputValidator((d) => cvInputSchema.parse(d))
  .handler(async ({ data }): Promise<Result<Analysis>> => {
    try {
      const text = await runModel(
        `Compare o currículo com a vaga.
- score: percentual realista de compatibilidade (0-100) com base em requisitos atendidos.
- summary: 2 a 3 frases objetivas.
- found: palavras-chave importantes da vaga que o currículo comprova (mesmo com sinônimo).
- missing: palavras-chave importantes da vaga ausentes do currículo.
- suggestions: 4 a 8 sugestões. "reescrita" = melhorar a forma de apresentar algo que JÁ está no currículo. "lacuna" = requisito ausente que a pessoa só deve incluir se realmente possuir.
Use termos curtos nas palavras-chave.\n\n${block(data.job, data.resume)}`,
        { type: "json_schema", name: "analise", schema: analysisSchema, strict: true },
      );
      const parsed = JSON.parse(text) as Analysis;
      parsed.score = Math.max(0, Math.min(100, Math.round(parsed.score)));
      return { ok: true, data: parsed };
    } catch (e) {
      return { ok: false, error: friendlyError(e) };
    }
  });

export const optimizeCv = createServerFn({ method: "POST" })
  .inputValidator((d) => cvInputSchema.parse(d))
  .handler(async ({ data }): Promise<Result<{ text: string; unsupported: string[] }>> => {
    try {
      const text = await runModel(
        `Reescreva o currículo original otimizado para ATS e para esta vaga.
- Mantenha todos os fatos: nomes, empresas, cargos, datas, formação e contatos exatamente como no original.
- Pode reorganizar, resumir, usar verbos de ação e adotar a terminologia da vaga SOMENTE quando houver equivalente comprovado no original.
- Não acrescente nenhuma habilidade, ferramenta, curso ou experiência ausente do original. Se a vaga pede algo que o currículo não tem, simplesmente não inclua.
- Formato em texto puro: primeira linha = nome; segunda linha = contatos; depois seções com títulos padrão em linhas iniciadas por "## " (ex.: ## Resumo profissional, ## Experiência profissional, ## Formação acadêmica, ## Habilidades); itens com "- ". Sem tabelas, colunas, emojis ou markdown além disso.
Devolva apenas o currículo.\n\n${block(data.job, data.resume)}`,
        { type: "text" },
      );
      const clean = text.replace(/\*\*/g, "").trim();
      return { ok: true, data: { text: clean, unsupported: findUnsupportedTerms(data.resume, clean, data.job) } };
    } catch (e) {
      return { ok: false, error: friendlyError(e) };
    }
  });
