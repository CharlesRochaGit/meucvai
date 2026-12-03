import { beforeEach, describe, expect, it, vi } from "vitest";
const model = vi.hoisted(() => vi.fn());
vi.mock("@/lib/cv.server", () => ({ runModel: model, friendlyError: () => "Falha" }));
vi.mock("@tanstack/react-start", () => ({
  createServerFn: () => ({
    inputValidator: (validate: (input: unknown) => unknown) => ({
      handler: (handler: (options: { data: unknown }) => Promise<unknown>) => (options: { data: unknown }) => handler({ data: validate(options.data) }),
    }),
  }),
}));
import { analyzeCv, optimizeCv } from "@/lib/cv.functions";
import { analysisOutputSchema } from "@/lib/cv";

const input = {
  job: "Analista de marketing. Buscamos experiência em campanhas, comunicação, Excel, Python e Google Analytics. Responsabilidades: relatórios e redes sociais.",
  resume: "Ana Souza\nExperiência: Analista de marketing na Empresa Alfa, de 2021 a 2024. Criação de campanhas e relatórios com Excel. Formação: Administração. Comunicação com clientes e gestão de redes sociais.",
};
const result = { score: 65, summary: "Experiência relevante com lacunas em ferramentas.", strengths: ["Experiência em campanhas"], found: [{ term: "Excel", category: "ferramenta" }], missing: [{ term: "Python", category: "tecnica" }], suggestions: [{ kind: "lacuna", text: "Python não está no currículo." }] };
describe("Análise e fidelidade factual", () => {
  beforeEach(() => vi.clearAllMocks());
  it("retorna resultado real estruturado, com pontos fortes e lacunas", async () => {
    model.mockResolvedValue(JSON.stringify(result));
    expect(await analyzeCv({ data: input })).toEqual({ ok: true, data: result });
  });
  it.each([-1, 101])("rejeita percentual fora de 0–100: %s", (score) => {
    expect(analysisOutputSchema.safeParse({ ...result, score }).success).toBe(false);
  });
  it("bloqueia reescrita que a auditoria identifica como inventada", async () => {
    model.mockResolvedValueOnce("Ana Souza\nHabilidades: Excel e Python").mockResolvedValueOnce('{"faithful":false}');
    expect((await optimizeCv({ data: input })).ok).toBe(false);
  });
  it("aceita reescrita fiel sem incluir ferramentas ausentes", async () => {
    model.mockResolvedValueOnce("Ana Souza\n## Habilidades\n- Excel\n- Comunicação").mockResolvedValueOnce('{"faithful":true}');
    const optimized = await optimizeCv({ data: input });
    expect(optimized.ok).toBe(true);
    if (!optimized.ok) throw new Error("Expected audited resume");
    expect(optimized.data.unsupported).toEqual([]);
    expect(optimized.data.text).not.toContain("Python");
    expect(optimized.data.text).not.toContain("Google Analytics");
  });
});