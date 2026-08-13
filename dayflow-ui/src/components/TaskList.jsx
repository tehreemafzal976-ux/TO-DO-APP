import { ClipboardList, Plus } from "lucide-react";
import TaskCard from "@/components/TaskCard";
import LoadingState from "@/components/LoadingState";
import ErrorMessage from "@/components/ErrorMessage";

function EmptyState({ onAddTask }) {
  return (
    <div className="rounded-2xl border border-dashed border-border/80 bg-card/60 px-6 py-16 text-center shadow-card backdrop-blur-xs">
      <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/20">
        <ClipboardList className="h-7 w-7" />
      </span>
      <h3 className="mt-4 text-lg font-bold tracking-tight text-foreground">No tasks found</h3>
      <p className="mx-auto mt-1.5 max-w-sm text-sm text-muted-foreground">
        You're all caught up or no tasks match your active filters. Create a new task to stay
        organized.
      </p>
      <button
        type="button"
        onClick={onAddTask}
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-4.5 py-2.5 text-sm font-bold text-primary-foreground shadow-md shadow-primary/20 transition-all hover:opacity-90 hover:shadow-lg focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
      >
        <Plus className="h-4 w-4" />
        Add Task
      </button>
    </div>
  );
}

/** Renders loading, error, empty and populated states for a list of tasks. */
export default function TaskList({
  tasks,
  loading,
  error,
  onRetry,
  onToggleStatus,
  onEdit,
  onDelete,
  onAddTask,
}) {
  if (loading) return <LoadingState />;
  if (error) return <ErrorMessage message={error} onRetry={onRetry} />;
  if (tasks.length === 0) return <EmptyState onAddTask={onAddTask} />;

  return (
    <div className="flex flex-col gap-3.5">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onToggleStatus={onToggleStatus}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
