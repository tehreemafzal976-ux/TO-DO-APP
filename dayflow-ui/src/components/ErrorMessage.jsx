import { AlertTriangle, RotateCcw } from "lucide-react";

/** Reusable error panel. Later used to surface API/backend errors. */
export default function ErrorMessage({
  title = "Something went wrong",
  message = "We couldn't load your tasks. Please try again.",
  onRetry,
}) {
  return (
    <div
      role="alert"
      className="rounded-2xl border border-destructive/25 bg-destructive/8 p-5 shadow-card"
    >
      <div className="flex items-start gap-3">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-destructive/12 text-destructive">
          <AlertTriangle className="h-4.5 w-4.5" />
        </span>
        <div className="min-w-0">
          <p className="font-semibold">{title}</p>
          <p className="mt-1 text-sm text-muted-foreground">{message}</p>
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="mt-3 inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-3 py-2 text-sm font-semibold transition-colors hover:bg-muted"
            >
              <RotateCcw className="h-4 w-4" />
              Try again
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
