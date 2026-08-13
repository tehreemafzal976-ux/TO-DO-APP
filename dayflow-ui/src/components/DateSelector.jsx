import { ChevronLeft, ChevronRight, CalendarDays, Download } from "lucide-react";
import { formatLongDate, shiftDate } from "@/lib/date";

/**
 * Date navigation: previous / next day, selected date, date picker
 * and PDF download action.
 */
export default function DateSelector({ selectedDate, onDateChange, onDownloadPdf }) {
  return (
    <section className="rounded-2xl border border-border/80 bg-card p-4 shadow-card sm:p-5">
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 rounded-xl border border-border/80 bg-muted/30 p-1">
            <button
              type="button"
              onClick={() => onDateChange(shiftDate(selectedDate, -1))}
              aria-label="Previous day"
              title="Previous day"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-muted-foreground transition-all hover:bg-surface hover:text-foreground hover:shadow-xs focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              <ChevronLeft className="h-4.5 w-4.5" />
            </button>
            <button
              type="button"
              onClick={() => onDateChange(shiftDate(selectedDate, 1))}
              aria-label="Next day"
              title="Next day"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-muted-foreground transition-all hover:bg-surface hover:text-foreground hover:shadow-xs focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              <ChevronRight className="h-4.5 w-4.5" />
            </button>
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-bold tracking-wider text-muted-foreground uppercase">
              Target Day
            </p>
            <p className="truncate text-base font-bold text-foreground sm:text-lg">
              {formatLongDate(selectedDate)}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          <label className="relative flex min-w-0 flex-1 items-center sm:flex-none">
            <CalendarDays className="pointer-events-none absolute left-3.5 h-4 w-4 text-muted-foreground" />
            <span className="sr-only">Pick a date</span>
            <input
              type="date"
              value={selectedDate}
              onChange={(event) => event.target.value && onDateChange(event.target.value)}
              className="w-full cursor-pointer rounded-xl border border-border/80 bg-surface py-2.5 pr-3.5 pl-10 text-sm font-semibold transition-all hover:border-border hover:bg-muted/40 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none sm:w-[11rem]"
            />
          </label>

          <button
            type="button"
            onClick={onDownloadPdf}
            className="inline-flex items-center gap-2 rounded-xl bg-primary/10 px-4 py-2.5 text-sm font-bold text-primary transition-all hover:bg-primary/20 hover:shadow-xs focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            <Download className="h-4 w-4" />
            Export PDF
          </button>
        </div>
      </div>
    </section>
  );
}
