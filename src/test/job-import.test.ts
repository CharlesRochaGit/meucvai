import { beforeEach, describe, expect, it, vi } from "vitest";
import { extractJobImages, jobLinkSchema, validateJobImages } from "@/lib/job-import";

const mocks = vi.hoisted(() => ({ recognize: vi.fn(), terminate: vi.fn() }));
vi.mock("tesseract.js", () => ({ createWorker: async () => mocks }));
vi.mock("tesseract.js/dist/worker.min.js?url", () => ({ default: "/ocr.worker.js" }));

describe("Importação de vagas", () => {
  beforeEach(() => vi.clearAllMocks());
  it.each(["jpg", "jpeg", "png", "webp"])("aceita imagens %s", (extension) => {
    const type = extension === "jpg" ? "jpeg" : extension;
    expect(() => validateJobImages([new File(["image"], `vaga.${extension}`, { type: `image/${type}` })])).not.toThrow();
  });
  it("rejeita arquivos que não são imagens permitidas", () => {
    expect(() => validateJobImages([new File(["text"], "vaga.pdf", { type: "application/pdf" })])).toThrow();
    expect(() => validateJobImages([new File(["image"], "vaga.png", { type: "text/html" })])).toThrow();
  });
  it("combina múltiplos prints na ordem selecionada", async () => {
    mocks.recognize.mockResolvedValueOnce({ data: { text: "Analista de marketing\nResponsabilidades: criar campanhas" } }).mockResolvedValueOnce({ data: { text: "Requisitos: Excel e comunicação" } });
    const files = [new File(["a"], "1.png", { type: "image/png" }), new File(["b"], "2.jpg", { type: "image/jpeg" })];
    expect(await extractJobImages(files, vi.fn())).toBe("Analista de marketing\nResponsabilidades: criar campanhas\n\nRequisitos: Excel e comunicação");
    expect(mocks.recognize.mock.calls.map((call) => call[0])).toEqual(files);
    expect(mocks.terminate).toHaveBeenCalledOnce();
  });
  it("não substitui a vaga por resultado vazio", async () => {
    mocks.recognize.mockResolvedValue({ data: { text: " " } });
    await expect(extractJobImages([new File(["a"], "vaga.png", { type: "image/png" })], vi.fn())).rejects.toThrow();
    expect(mocks.terminate).toHaveBeenCalledOnce();
  });
  it("aceita links públicos de sites de vagas", () => {
    for (const url of ["https://www.linkedin.com/jobs/view/123", "https://empresa.gupy.io/jobs/123", "https://br.indeed.com/viewjob?jk=abc"]) expect(jobLinkSchema.parse({ url }).url).toBe(url);
  });
  it.each(["http://example.com/job", "https://127.0.0.1/job", "https://localhost/job", "https://[::1]/", "https://user:pass@example.com/job", "https://site.internal/job"])("rejeita link não público %s", (url) => {
    expect(jobLinkSchema.safeParse({ url }).success).toBe(false);
  });
});