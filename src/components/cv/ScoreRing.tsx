export function ScoreRing({ score }: { score: number }) {
  const r = 52;
  const c = 2 * Math.PI * r;
  const color = score >= 75 ? "text-success" : score >= 50 ? "text-primary" : score >= 30 ? "text-warning" : "text-destructive";
  const label = score >= 75 ? "Alta compatibilidade" : score >= 50 ? "Boa compatibilidade" : score >= 30 ? "Compatibilidade parcial" : "Baixa compatibilidade";
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative size-36">
        <svg viewBox="0 0 120 120" className="size-full -rotate-90">
          <circle cx="60" cy="60" r={r} className="fill-none stroke-muted" strokeWidth="10" />
          <circle
            cx="60" cy="60" r={r}
            className={`fill-none stroke-current ${color} transition-all duration-700`}
            strokeWidth="10" strokeLinecap="round"
            strokeDasharray={c} strokeDashoffset={c - (score / 100) * c}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-4xl font-extrabold text-foreground" data-testid="score">{score}%</span>
          <span className="text-xs text-muted-foreground">correspondência</span>
        </div>
      </div>
      <span className={`text-sm font-semibold ${color}`}>{label}</span>
    </div>
  );
}
