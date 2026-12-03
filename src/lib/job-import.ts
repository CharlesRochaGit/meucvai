import { z } from "zod";

export const jobLinkSchema = z.object({
  url: z.string().trim().max(2048).url("Informe um link válido.").refine((value) => {
    const url = new URL(value);
    const host = url.hostname.toLowerCase();
    return url.protocol === "https:" && !url.username && !url.password && (!url.port || url.port === "443") &&
      host.includes(".") && !host.endsWith(".local") && !host.endsWith(".localhost") &&
      !host.endsWith(".internal") && !/^[\d.]+$/.test(host) && !host.includes(":");
  }, "Use um link HTTPS público de uma vaga."),
});

export function validateJobImages(files: readonly File[]): void {
  if (files.length === 0) throw new Error("Selecione ao menos uma imagem.");
  for (const file of files) {
    if (!/\.(jpe?g|png|webp)$/i.test(file.name) || !["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      throw new Error("Selecione apenas imagens JPG, JPEG, PNG ou WEBP.");
    }
  }
}

export async function extractJobImages(files: readonly File[], onProgress: (progress: string) => void): Promise<string> {
  validateJobImages(files);
  const { createWorker } = await import("tesseract.js");
  const { default: workerPath } = await import("tesseract.js/dist/worker.min.js?url");
  let imageIndex = 0;
  const worker = await createWorker("por+eng", 1, {
    workerPath,
    workerBlobURL: false,
    logger: (message) => {
      const percent = Math.round((message.progress ?? 0) * 100);
      onProgress(message.status === "recognizing text" ? `Lendo imagem ${imageIndex + 1} de ${files.length}: ${percent}%` : "Preparando leitura das imagens...");
    },
  });
  try {
    const texts: string[] = [];
    for (const file of files) {
      const result = await worker.recognize(file);
      const text = result.data.text.trim();
      if (!text) throw new Error("Não foi encontrado texto em uma das imagens. Escolha um print mais nítido ou cole a vaga manualmente.");
      texts.push(text);
      imageIndex++;
    }
    return texts.join("\n\n");
  } finally {
    await worker.terminate();
  }
}