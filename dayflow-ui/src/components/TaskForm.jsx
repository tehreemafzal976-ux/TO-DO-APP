import { useEffect, useState } from "react";
import { X, Calendar, Flag, Sparkles } from "lucide-react";

const inputClass =
  "w-full rounded-xl border border-border/80 bg-surface px-3.5 py-2.5 text-sm font-medium text-foreground placeholder:text-muted-foreground/70 transition-all hover:border-border focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none";
const labelClass = "text-xs font-bold uppercase tracking-wider text-muted-foreground";

/**
 * Modal form used for both creating and editing a task.
 * `task` is null when adding, or the task being edited.
 */
export default function TaskForm({ open, task, defaultDate, onSubmit, onClose }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    date: defaultDate,
    priority: "medium",
    status: "pending",
  });
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) return;
    setError("");
    setForm({
      title: task?.title ?? "",
      description: task?.description ?? "",
      date: task?.date ?? defaultDate,
      priority: task?.priority ?? "medium",
      status: task?.status ?? "pending",
    });
  }, [open, task, defaultDate]);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const isEditing = Boolean(task);

  const setField = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.title.trim()) {
      setError("Please enter a task title.");
      return;
    }
    onSubmit({ ...form, title: form.title.trim(), description: form.description.trim() });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4">
      <div
        className="absolute inset-0 bg-foreground/40 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={isEditing ? "Edit task" : "Add task"}
        className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-2xl border border-border/80 bg-surface/95 p-6 shadow-2xl backdrop-blur-md sm:rounded-2xl sm:p-7"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold tracking-tight text-foreground">
                {isEditing ? "Edit Task" : "Create New Task"}
              </h2>
              <Sparkles className="h-4 w-4 text-primary" />
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              {isEditing
                ? "Update your task details and press save."
                : "Fill in task details to add it to your schedule."}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-border/80 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="task-title" className={labelClass}>
              Task Title <span className="text-destructive">*</span>
            </label>
            <input
              id="task-title"
              value={form.title}
              onChange={(event) => setField("title", event.target.value)}
              placeholder="e.g. Build Task REST API"
              className={inputClass}
              autoFocus
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="task-description" className={labelClass}>
              Description
            </label>
            <textarea
              id="task-description"
              rows={3}
              value={form.description}
              onChange={(event) => setField("description", event.target.value)}
              placeholder="Add additional details or notes (optional)"
              className={`${inputClass} resize-none`}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor="task-date" className={labelClass}>
                Due Date
              </label>
              <input
                id="task-date"
                type="date"
                value={form.date}
                onChange={(event) => setField("date", event.target.value)}
                className={inputClass}
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="task-priority" className={labelClass}>
                Priority Level
              </label>
              <select
                id="task-priority"
                value={form.priority}
                onChange={(event) => setField("priority", event.target.value)}
                className={inputClass}
              >
                <option value="high">🔥 High Priority</option>
                <option value="medium">⚡ Medium Priority</option>
                <option value="low">🌱 Low Priority</option>
              </select>
            </div>
          </div>

          {isEditing && (
            <div className="space-y-1.5">
              <label htmlFor="task-status" className={labelClass}>
                Task Status
              </label>
              <select
                id="task-status"
                value={form.status}
                onChange={(event) => setField("status", event.target.value)}
                className={inputClass}
              >
                <option value="pending">⏳ Pending</option>
                <option value="completed">✅ Completed</option>
              </select>
            </div>
          )}

          {error && (
            <p className="rounded-xl border border-destructive/30 bg-destructive/10 px-3.5 py-2.5 text-xs font-semibold text-destructive">
              {error}
            </p>
          )}

          <div className="flex flex-col-reverse gap-2.5 pt-3 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-border/80 bg-surface px-4.5 py-2.5 text-sm font-bold text-foreground transition-all hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground shadow-md shadow-primary/20 transition-all hover:opacity-90 hover:shadow-lg focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              {isEditing ? "Save Changes" : "Create Task"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
