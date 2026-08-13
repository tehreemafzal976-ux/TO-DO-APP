/** Compact statistic card used in the dashboard summary row. */
export default function SummaryCard({ label, value, icon: Icon, tone = "neutral", hint }) {
  const tones = {
    neutral: "bg-secondary text-secondary-foreground border-border/60",
    accent: "bg-primary/10 text-primary border-primary/20",
    success: "bg-success/10 text-success border-success/20",
    warning: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
    danger: "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20",
  };

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-border/80 bg-card p-5 shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-border hover:shadow-elevated">
      <div className="flex items-start justify-between gap-3">
        <span className="text-xs font-bold tracking-wider text-muted-foreground uppercase">
          {label}
        </span>
        <span
          className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl border transition-transform duration-200 group-hover:scale-110 ${tones[tone]}`}
        >
          <Icon className="h-5 w-5" />
        </span>
      </div>
      <p className="mt-3 text-3xl font-extrabold tracking-tight tabular-nums text-foreground">
        {value}
      </p>
      {hint && <p className="mt-1 text-xs font-medium text-muted-foreground/80">{hint}</p>}
    </div>
  );
}
