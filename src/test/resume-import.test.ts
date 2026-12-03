import { beforeEach, describe, expect, it, vi } from "vitest";
import { extractResumeText, getResumeFileFormat } from "@/lib/resume-import";

const mocks = vi.hoisted(() => ({ extract: vi.fn(), getPage: vi.fn(), destroy: vi.fn() }));
vi.mock("mammoth/mammoth.browser", () => ({ extractRawText: mocks.extract }));
vi.mock("pdfjs-dist/build/pdf.worker.min.mjs?url", () => ({ default: "/pdf.worker.mjs" }));
vi.mock("pdfjs-dist", () => ({
  GlobalWorkerOptions: {},
  getDocument: () => ({ promise: Promise.resolve({ numPages: 2, getPage: mocks.getPage }), destroy: mocks.destroy }),
}));

function file(name: string) {
  const input = new File(["test"], name);
  Object.defineProperty(input, "arrayBuffer", { value: async () => new ArrayBuffer(4) });
  return input;
}

describe("Importação local do currículo", () => {
  beforeEach(() => vi.clearAllMocks());
  it("aceita PDF e DOCX, incluindo extensões maiúsculas", () => {
    expect(getResumeFileFormat("Currículo.PDF")).toBe("pdf");
    expect(getResumeFileFormat("Currículo.DOCX")).toBe("docx");
  });
  it.each(["resume.doc", "resume.txt", "resume.pdf.exe"])("rejeita %s", (name) => {
    expect(() => getResumeFileFormat(name)).toThrow();
  });
  it("preenche texto extraído de DOCX sem interpretar HTML", async () => {
    mocks.extract.mockResolvedValue({ value: "Ana Souza\r\n\r\nExperiência com Excel\n" });
    expect(await extractResumeText(file("resume.docx"))).toBe("Ana Souza\n\nExperiência com Excel");
    expect(mocks.extract).toHaveBeenCalledWith({ arrayBuffer: expect.any(ArrayBuffer) });
  });
  it("lê todas as páginas PDF em ordem e encerra o leitor", async () => {
    mocks.getPage.mockImplementation(async (page: number) => ({
      getTextContent: async () => ({ items: [{ str: page === 1 ? "Ana Souza" : "Formação em Administração", transform: [1, 0, 0, 1, 0, 700], hasEOL: true }] }),
      cleanup: vi.fn(),
    }));
    expect(await extractResumeText(file("resume.pdf"))).toBe("Ana Souza\n\nFormação em Administração");
    expect(mocks.getPage.mock.calls.map((call) => call[0])).toEqual([1, 2]);
    expect(mocks.destroy).toHaveBeenCalledOnce();
  });
  it("não retorna conteúdo quando o arquivo está corrompido", async () => {
    mocks.extract.mockRejectedValue(new Error("invalid zip"));
    await expect(extractResumeText(file("resume.docx"))).rejects.toThrow();
  });
  it("não aceita extração vazia", async () => {
    mocks.extract.mockResolvedValue({ value: " \n " });
    await expect(extractResumeText(file("resume.docx"))).rejects.toThrow();
  });
});