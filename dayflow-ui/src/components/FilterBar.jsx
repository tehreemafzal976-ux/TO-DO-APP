import SearchBar from "@/components/SearchBar";

const selectClass =
  "w-full cursor-pointer rounded-xl border border-border/80 bg-surface px-3.5 py-2.5 text-sm font-semibold text-foreground transition-all hover:border-border hover:bg-muted/40 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none";

/** Toolbar with search, priority filter, status filter and date filter. */
export default function FilterBar({ filters, onFilterChange, search, onSearchChange }) {
  const update = (key) => (event) => onFilterChange({ ...filters, [key]: event.target.value });

  return (
    <section className="rounded-2xl border border-border/80 bg-card p-4 shadow-card">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <SearchBar value={search} onChange={onSearchChange} />

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:flex lg:shrink-0">
          <label className="flex flex-col gap-1">
            <span className="sr-only">Filter by priority</span>
            <select value={filters.priority} onChange={update("priority")} className={selectClass}>
              <option value="all">All Priorities</option>
              <option value="high">High Priority</option>
              <option value="medium">Medium Priority</option>
              <option value="low">Low Priority</option>
            </select>
          </label>

          <label className="flex flex-col gap-1">
            <span className="sr-only">Filter by status</span>
            <select value={filters.status} onChange={update("status")} className={selectClass}>
              <option value="all">All Statuses</option>
              <option value="pending">Pending Only</option>
              <option value="completed">Completed Only</option>
            </select>
          </label>

          <label className="col-span-2 flex flex-col gap-1 sm:col-span-1">
            <span className="sr-only">Filter by date</span>
            <select
              value={filters.dateRange}
              onChange={update("dateRange")}
              className={selectClass}
            >
              <option value="selected">Selected Day</option>
              <option value="upcoming">Upcoming Tasks</option>
              <option value="all">All Dates</option>
            </select>
          </label>
        </div>
      </div>
    </section>
  );
}
