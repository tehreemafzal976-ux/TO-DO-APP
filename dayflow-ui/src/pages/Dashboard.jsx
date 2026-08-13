import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import {
  CalendarCheck,
  CheckCircle2,
  Clock,
  Flame,
  LayoutDashboard,
  CalendarClock,
  CalendarDays,
  Plus,
} from "lucide-react";

import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import SummaryCard from "@/components/SummaryCard";
import DateSelector from "@/components/DateSelector";
import FilterBar from "@/components/FilterBar";
import TaskList from "@/components/TaskList";
import TaskForm from "@/components/TaskForm";
import ConfirmDialog from "@/components/ConfirmDialog";

import { formatLongDate, todayKey } from "@/lib/date";
import * as taskService from "@/services/taskService";
import * as authService from "@/services/authService";

const NAV_ITEMS = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    to: "/dashboard",
  },
  {
    id: "today",
    label: "Today",
    icon: CalendarDays,
    to: "/today",
  },
  {
    id: "upcoming",
    label: "Upcoming",
    icon: CalendarClock,
    to: "/upcoming",
  },
  {
    id: "completed",
    label: "Completed",
    icon: CheckCircle2,
    to: "/completed",
  },
];

export default function Dashboard({ view = "dashboard" }) {
  const navigate = useNavigate();

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [user, setUser] = useState(null);

  const [selectedDate, setSelectedDate] = useState(todayKey());
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState({
    priority: "all",
    status: "all",
    dateRange: "selected",
  });

  const [formOpen, setFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [taskToDelete, setTaskToDelete] = useState(null);
  const [notice, setNotice] = useState("");

  // ----------------------------------------------------------
  // Load tasks from backend
  // ----------------------------------------------------------

  const loadTasks = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const data = await taskService.getTasks();

      // MySQL DATE values ko YYYY-MM-DD format mein normalize karna
      // taake frontend ki selectedDate ke saath properly compare hon.
      const normalizedTasks = data.map((task) => ({
        ...task,
        date: String(task.date).slice(0, 10),
      }));

      setTasks(normalizedTasks);
    } catch (error) {
      console.error("Load tasks error:", error);

      setError("We couldn't load your tasks. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  // ----------------------------------------------------------
  // Get current logged-in user
  // ----------------------------------------------------------

  useEffect(() => {
    setUser(authService.getCurrentUser());
  }, []);

  // ----------------------------------------------------------
  // Logout
  // ----------------------------------------------------------

  const handleLogout = async () => {
    await authService.logout();
    navigate({ to: "/login" });
  };

  // ----------------------------------------------------------
  // View filters
  // ----------------------------------------------------------

  const effectiveFilters = useMemo(() => {
    if (view === "today") {
      return {
        ...filters,
        dateRange: "selected",
      };
    }

    if (view === "upcoming") {
      return {
        ...filters,
        dateRange: "upcoming",
      };
    }

    if (view === "completed") {
      return {
        ...filters,
        status: "completed",
        dateRange: "all",
      };
    }

    return filters;
  }, [filters, view]);

  // ----------------------------------------------------------
  // Visible tasks
  // ----------------------------------------------------------

  const visibleTasks = useMemo(() => {
    const query = search.trim().toLowerCase();

    const { priority, status, dateRange } = effectiveFilters;

    return tasks
      .filter((task) => {
        if (dateRange === "selected" && task.date !== selectedDate) {
          return false;
        }

        if (dateRange === "upcoming" && task.date <= selectedDate) {
          return false;
        }

        if (priority !== "all" && task.priority !== priority) {
          return false;
        }

        if (status !== "all" && task.status !== status) {
          return false;
        }

        if (query) {
          const haystack = `${task.title} ${task.description || ""}`.toLowerCase();

          if (!haystack.includes(query)) {
            return false;
          }
        }

        return true;
      })
      .sort((a, b) => a.date.localeCompare(b.date) || Number(a.id) - Number(b.id));
  }, [tasks, search, effectiveFilters, selectedDate]);

  // ----------------------------------------------------------
  // Tasks for selected day
  // ----------------------------------------------------------

  const dayTasks = useMemo(
    () => tasks.filter((task) => task.date === selectedDate),
    [tasks, selectedDate],
  );

  // ----------------------------------------------------------
  // Statistics
  // ----------------------------------------------------------

  const stats = useMemo(
    () => ({
      total: dayTasks.length,

      completed: dayTasks.filter((task) => task.status === "completed").length,

      pending: dayTasks.filter((task) => task.status === "pending").length,

      highPriority: dayTasks.filter((task) => task.priority === "high").length,
    }),
    [dayTasks],
  );

  // ----------------------------------------------------------
  // Sidebar / Navbar counts
  // ----------------------------------------------------------

  const navItems = NAV_ITEMS.map((item) => ({
    ...item,

    count:
      item.id === "today"
        ? dayTasks.length
        : item.id === "completed"
          ? tasks.filter((task) => task.status === "completed").length
          : item.id === "upcoming"
            ? tasks.filter((task) => task.date > selectedDate).length
            : undefined,
  }));

  // ----------------------------------------------------------
  // Add task
  // ----------------------------------------------------------

  const openAddTask = () => {
    setEditingTask(null);
    setFormOpen(true);
  };

  // ----------------------------------------------------------
  // Edit task
  // ----------------------------------------------------------

  const openEditTask = (task) => {
    setEditingTask(task);
    setFormOpen(true);
  };

  // ----------------------------------------------------------
  // Create / Update task
  // ----------------------------------------------------------

  const handleSubmitTask = async (values) => {
    try {
      if (editingTask) {
        const updated = await taskService.updateTask(editingTask.id, values);

        const normalizedUpdated = {
          ...updated,
          date: String(updated.date).slice(0, 10),
        };

        setTasks((prev) =>
          prev.map((task) => (task.id === normalizedUpdated.id ? normalizedUpdated : task)),
        );
      } else {
        const created = await taskService.createTask(values);

        const normalizedCreated = {
          ...created,
          date: String(created.date).slice(0, 10),
        };

        setTasks((prev) => [normalizedCreated, ...prev]);

        // Newly created task ki date ko selected day bana do
        setSelectedDate(normalizedCreated.date);
      }

      setFormOpen(false);
      setEditingTask(null);
    } catch (error) {
      console.error("Save task error:", error);

      setError(error.message || "Something went wrong while saving the task.");
    }
  };

  // ----------------------------------------------------------
  // Toggle task status
  // ----------------------------------------------------------

  const handleToggleStatus = async (task) => {
    try {
      const nextStatus = task.status === "completed" ? "pending" : "completed";

      const updated = await taskService.updateTask(task.id, {
        status: nextStatus,
      });

      const normalizedUpdated = {
        ...updated,
        date: String(updated.date).slice(0, 10),
      };

      setTasks((prev) =>
        prev.map((item) => (item.id === normalizedUpdated.id ? normalizedUpdated : item)),
      );
    } catch (error) {
      console.error("Toggle task error:", error);

      setError(error.message || "Something went wrong while updating the task.");
    }
  };

  // ----------------------------------------------------------
  // Delete task
  // ----------------------------------------------------------

  const handleConfirmDelete = async () => {
    if (!taskToDelete) return;

    try {
      await taskService.deleteTask(taskToDelete.id);

      setTasks((prev) => prev.filter((task) => task.id !== taskToDelete.id));

      setTaskToDelete(null);
    } catch (error) {
      console.error("Delete task error:", error);

      setError(error.message || "Something went wrong while deleting the task.");
    }
  };

  // ----------------------------------------------------------
  // PDF
  // ----------------------------------------------------------

  const handleDownloadPdf = async () => {
    try {
      setNotice("Generating PDF...");

      await taskService.downloadTasksPdf(selectedDate);

      setNotice("PDF downloaded successfully.");

      setTimeout(() => {
        setNotice("");
      }, 3000);
    } catch (error) {
      console.error("PDF download error:", error);

      setNotice(error.message || "Unable to download PDF.");

      setTimeout(() => {
        setNotice("");
      }, 4000);
    }
  };

  // Dynamic greeting based on current time
  const timeGreeting = useMemo(() => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  }, []);

  const completionPercent = useMemo(() => {
    return stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;
  }, [stats]);

  // ----------------------------------------------------------
  // UI
  // ----------------------------------------------------------

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar
        navItems={navItems}
        user={user}
        onLogout={handleLogout}
        onOpenMobileNav={() => setMobileNavOpen(true)}
      />

      <div className="mx-auto flex max-w-[1600px]">
        <Sidebar
          navItems={navItems}
          mobileOpen={mobileNavOpen}
          onCloseMobile={() => setMobileNavOpen(false)}
          onLogout={handleLogout}
        />

        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 sm:py-8">
          {/* Header */}

          <header className="grid gap-4 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-sm font-semibold text-muted-foreground">
                <CalendarCheck className="h-4 w-4 text-primary" />
                <span>{formatLongDate(selectedDate)}</span>
              </div>

              <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
                {timeGreeting}, {user?.name ? user.name.split(" ")[0] : "Productive User"} 👋
              </h1>

              <p className="mt-1 text-sm text-muted-foreground sm:text-base">
                Track your goals, manage tasks and boost daily output.
              </p>
            </div>

            <button
              type="button"
              onClick={openAddTask}
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-primary-foreground shadow-md shadow-primary/20 transition-all hover:opacity-95 hover:shadow-lg focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none md:w-auto"
            >
              <Plus className="h-4.5 w-4.5 stroke-[2.5]" />
              Add Task
            </button>
          </header>

          {/* Productivity progress bar banner */}
          {stats.total > 0 && (
            <div className="mt-5 rounded-2xl border border-border/80 bg-card p-4.5 shadow-card">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-muted-foreground uppercase tracking-wider">
                  Daily Progress ({stats.completed}/{stats.total} Tasks)
                </span>
                <span className="text-primary">{completionPercent}% Completed</span>
              </div>
              <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-primary transition-all duration-500 ease-out"
                  style={{ width: `${completionPercent}%` }}
                />
              </div>
            </div>
          )}

          {/* Summary cards */}

          <section className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
            <SummaryCard
              label="Total Tasks"
              value={stats.total}
              icon={LayoutDashboard}
              tone="accent"
              hint="Selected day"
            />

            <SummaryCard
              label="Completed"
              value={stats.completed}
              icon={CheckCircle2}
              tone="success"
              hint={completionPercent === 100 ? "All finished! 🎉" : "Progress made"}
            />

            <SummaryCard
              label="Pending"
              value={stats.pending}
              icon={Clock}
              tone="warning"
              hint="Remaining items"
            />

            <SummaryCard
              label="High Priority"
              value={stats.highPriority}
              icon={Flame}
              tone="danger"
              hint="Immediate focus"
            />
          </section>

          {/* Main content */}

          <div className="mt-6 space-y-4">
            <DateSelector
              selectedDate={selectedDate}
              onDateChange={setSelectedDate}
              onDownloadPdf={handleDownloadPdf}
            />

            {notice && (
              <p className="rounded-xl border border-primary/20 bg-primary/10 px-4 py-3 text-sm font-semibold text-primary animate-in fade-in">
                {notice}
              </p>
            )}

            {error && (
              <p className="rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm font-semibold text-destructive animate-in fade-in">
                {error}
              </p>
            )}

            <FilterBar
              filters={filters}
              onFilterChange={setFilters}
              search={search}
              onSearchChange={setSearch}
            />

            <section>
              <div className="mb-3.5 flex items-center justify-between gap-3">
                <h2 className="text-base font-bold tracking-tight text-foreground">
                  Task Directory
                </h2>

                <span className="rounded-lg bg-muted px-2.5 py-1 text-xs font-bold text-muted-foreground">
                  {visibleTasks.length} {visibleTasks.length === 1 ? "task" : "tasks"}
                </span>
              </div>

              <TaskList
                tasks={visibleTasks}
                loading={loading}
                error={error}
                onRetry={loadTasks}
                onToggleStatus={handleToggleStatus}
                onEdit={openEditTask}
                onDelete={setTaskToDelete}
                onAddTask={openAddTask}
              />
            </section>
          </div>
        </main>
      </div>

      {/* Task form */}

      <TaskForm
        open={formOpen}
        task={editingTask}
        defaultDate={selectedDate}
        onSubmit={handleSubmitTask}
        onClose={() => {
          setFormOpen(false);
          setEditingTask(null);
        }}
      />

      {/* Delete confirmation */}

      <ConfirmDialog
        open={Boolean(taskToDelete)}
        title="Delete Task"
        message="Are you sure you want to delete this task? This action cannot be reversed."
        onConfirm={handleConfirmDelete}
        onCancel={() => setTaskToDelete(null)}
      />
    </div>
  );
}
