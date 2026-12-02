export type ResumeFileFormat = "pdf" | "docx";

export function getResumeFileFormat(name: string): ResumeFileFormat {
  const extension = name.split(".").at(-1)?.toLowerCase();
  if (extension === "pdf" || extension === "docx") return extension;
  throw new Error("Formato não permitido. Selecione um arquivo PDF (.pdf) ou Word (.docx).");
}

export async function extractResumeText(file: File): Promise<string> {
  const format = getResumeFileFormat(file.name);
  let text: string;
  try {
    const buffer = await file.arrayBuffer();
    if (format === "pdf") {
      const pdfjs = await import("pdfjs-dist");
      const worker = await import("pdfjs-dist/build/pdf.worker.min.mjs?url");
      pdfjs.GlobalWorkerOptions.workerSrc = worker.default;
      const task = pdfjs.getDocument({ data: new Uint8Array(buffer), isEvalSupported: false });
      try {
        const document = await task.promise;
        const pages: string[] = [];
        for (let index = 1; index <= document.numPages; index++) {
          const page = await document.getPage(index);
          const content = await page.getTextContent();
          let pageText = "";
          let previousY: number | undefined;
          for (const item of content.items) {
            if (!("str" in item)) continue;
            const y = item.transform[5] as number | undefined;
            if (previousY !== undefined && y !== undefined && Math.abs(y - previousY) > 2 && !pageText.endsWith("\n")) pageText += "\n";
            pageText += item.str + (item.hasEOL ? "\n" : " ");
            previousY = y;
          }
          pages.push(pageText.trim());
          page.cleanup();
        }
        text = pages.join("\n\n");
      } finally {
        await task.destroy();
      }
    } else {
      const mammoth = await import("mammoth/mammoth.browser");
      const result = await mammoth.extractRawText({ arrayBuffer: buffer });
      text = result.value;
    }
  } catch {
    throw new Error("Não foi possível ler o arquivo. Confira se ele está válido e sem senha, ou cole o currículo manualmente.");
  }
  const cleaned = text.replace(/\r\n?/g, "\n").replace(/[ \t]+\n/g, "\n").trim();
  if (!cleaned) {
    throw new Error("Nenhum texto foi encontrado. Se o documento for uma imagem ou um PDF digitalizado, cole o currículo manualmente.");
  }
  return cleaned;
}