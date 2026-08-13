import { Search, X } from "lucide-react";

/** Search input for filtering the current task list. */
export default function SearchBar({ value, onChange }) {
  return (
    <div className="relative min-w-0 flex-1">
      <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted-foreground transition-colors group-focus-within:text-primary" />
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search tasks by title or description..."
        aria-label="Search tasks"
        className="w-full rounded-xl border border-border/80 bg-surface py-2.5 pr-9 pl-10 text-sm font-medium placeholder:text-muted-foreground/70 transition-all hover:border-border focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="absolute top-1/2 right-2.5 grid h-6 w-6 -translate-y-1/2 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
}
