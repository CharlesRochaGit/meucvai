import { describe, expect, it } from "vitest";
import { findUnsupportedTerms } from "../lib/cv";

describe("findUnsupportedTerms", () => {
  it("sinaliza termo da vaga que não está no currículo original", () => {
    expect(findUnsupportedTerms("Experiência com Excel e vendas", "Experiência com Excel, vendas e Python", "Buscamos Python e Excel")).toEqual(["python"]);
  });
  it("não sinaliza termos já presentes no original, ignorando acentos", () => {
    expect(findUnsupportedTerms("Gestão de equipes", "GESTAO de equipes", "Gestão de equipes")).toEqual([]);
  });
});
