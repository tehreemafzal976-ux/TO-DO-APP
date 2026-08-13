import { Check, Pencil, Trash2, CalendarDays, Clock, AlertCircle } from "lucide-react";
import { formatShortDate } from "@/lib/date";

const priorityBadgeConfig = {
  high: {
    badge: "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20",
    dot: "bg-rose-500",
    label: "High Priority",
  },
  medium: {
    badge: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
    dot: "bg-amber-500",
    label: "Medium Priority",
  },
  low: {
    badge: "bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/20",
    dot: "bg-sky-500",
    label: "Low Priority",
  },
};

/** Single task card with completion toggle, metadata and row actions. */
export default function TaskCard({ task, onToggleStatus, onEdit, onDelete }) {
  const completed = task.status === "completed";
  const priorityInfo = priorityBadgeConfig[task.priority] || priorityBadgeConfig.medium;

  return (
    <article
      className={`group relative overflow-hidden rounded-2xl border p-4.5 shadow-card transition-all duration-200 hover:shadow-elevated sm:p-5 ${
        completed ? "border-border/60 bg-muted/30" : "border-border/80 bg-card hover:border-border"
      }`}
    >
      <div className="flex items-start gap-3.5 sm:gap-4">
        <button
          type="button"
          onClick={() => onToggleStatus(task)}
          role="checkbox"
          aria-checked={completed}
          aria-label={
            completed ? `Mark ${task.title} as pending` : `Mark ${task.title} as completed`
          }
          className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-lg border transition-all duration-200 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none ${
            completed
              ? "border-success bg-success text-success-foreground shadow-xs scale-105"
              : "border-border/80 bg-surface hover:border-primary hover:bg-primary/5"
          }`}
        >
          {completed && <Check className="h-4 w-4 stroke-[2.5]" />}
        </button>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3
              className={`min-w-0 text-base font-bold tracking-tight transition-colors ${
                completed ? "text-muted-foreground/80 line-through" : "text-foreground"
              }`}
            >
              {task.title}
            </h3>

            <span
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-0.5 text-xs font-bold ${priorityInfo.badge}`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${priorityInfo.dot}`} />
              {priorityInfo.label}
            </span>

            <span
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-0.5 text-xs font-bold ${
                completed
                  ? "bg-success/10 text-success border border-success/20"
                  : "bg-secondary text-secondary-foreground border border-border/50"
              }`}
            >
              {completed ? (
                <>
                  <Check className="h-3 w-3" /> Done
                </>
              ) : (
                <>
                  <Clock className="h-3 w-3" /> Pending
                </>
              )}
            </span>
          </div>

          {task.description && (
            <p
              className={`mt-2 text-sm leading-relaxed ${
                completed ? "text-muted-foreground/70" : "text-muted-foreground"
              }`}
            >
              {task.description}
            </p>
          )}

          <div className="mt-3 flex items-center gap-4 text-xs font-semibold text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="h-3.5 w-3.5 text-muted-foreground/70" />
              {formatShortDate(task.date)}
            </span>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:opacity-90 group-hover:opacity-100 transition-opacity">
          <button
            type="button"
            onClick={() => onEdit(task)}
            aria-label={`Edit ${task.title}`}
            title="Edit task"
            className="grid h-9 w-9 place-items-center rounded-xl border border-border/80 text-muted-foreground transition-all hover:border-primary/40 hover:bg-primary/10 hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            <Pencil className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => onDelete(task)}
            aria-label={`Delete ${task.title}`}
            title="Delete task"
            className="grid h-9 w-9 place-items-center rounded-xl border border-border/80 text-muted-foreground transition-all hover:border-destructive/40 hover:bg-destructive/10 hover:text-destructive focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </article>
  );
}
