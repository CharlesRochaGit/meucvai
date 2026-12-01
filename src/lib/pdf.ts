export async function downloadResumePdf(text: string) {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const margin = 50;
  const width = doc.internal.pageSize.getWidth() - margin * 2;
  const bottom = doc.internal.pageSize.getHeight() - margin;
  let y = margin;
  const write = (t: string, size: number, style: "normal" | "bold", gap: number, indent = 0) => {
    doc.setFont("helvetica", style);
    doc.setFontSize(size);
    for (const line of doc.splitTextToSize(t, width - indent) as string[]) {
      if (y + size > bottom) {
        doc.addPage();
        y = margin;
      }
      doc.text(line, margin + indent, y + size);
      y += size * 1.35;
    }
    y += gap;
  };
  const lines = text.split("\n");
  lines.forEach((raw, i) => {
    const line = raw.trim();
    if (!line) return void (y += 4);
    if (i === 0) return write(line, 18, "bold", 2);
    if (line.startsWith("## ")) {
      y += 8;
      write(line.slice(3).toUpperCase(), 11.5, "bold", 2);
      doc.setLineWidth(0.5);
      doc.line(margin, y, margin + width, y);
      return void (y += 6);
    }
    if (line.startsWith("- ")) return write("• " + line.slice(2), 10.5, "normal", 1, 8);
    write(line, 10.5, "normal", 1);
  });
  doc.save("curriculo-otimizado.pdf");
}
