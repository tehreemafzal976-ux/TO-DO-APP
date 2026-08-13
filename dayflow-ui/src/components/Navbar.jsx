import { Link } from "@tanstack/react-router";
import { Menu, LogOut, CheckSquare, Sparkles } from "lucide-react";

/** Compact top navigation bar with logo, nav links and profile area. */
export default function Navbar({ onOpenMobileNav, navItems, user, onLogout }) {
  const initials = (user?.name || "User")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");

  return (
    <header className="sticky top-0 z-30 border-b border-border/80 bg-surface/90 backdrop-blur-xl transition-all">
      <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileNav}
            aria-label="Open navigation menu"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-border text-muted-foreground transition-all hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>

          <Link
            to="/dashboard"
            className="group flex items-center gap-3 transition-opacity hover:opacity-90"
          >
            <span className="relative grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-primary to-primary/80 font-bold text-primary-foreground shadow-md shadow-primary/20 transition-transform group-hover:scale-105">
              <CheckSquare className="h-5 w-5 text-primary-foreground" />
            </span>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="text-lg font-bold tracking-tight">Dayflow</span>
                <span className="inline-flex items-center gap-0.5 rounded-full bg-accent px-2 py-0.5 text-[10px] font-semibold text-accent-foreground">
                  <Sparkles className="h-2.5 w-2.5" /> PRO
                </span>
              </div>
              <span className="hidden text-xs text-muted-foreground sm:inline">Task Workspace</span>
            </div>
          </Link>

          <nav className="ml-8 hidden items-center gap-1.5 lg:flex">
            {navItems.map((item) => (
              <Link
                key={item.id}
                to={item.to}
                activeProps={{
                  className: "bg-accent text-accent-foreground font-semibold shadow-xs",
                }}
                inactiveProps={{
                  className: "text-muted-foreground hover:bg-muted/70 hover:text-foreground",
                }}
                className="flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-medium transition-all"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="flex items-center gap-3 rounded-2xl border border-border/80 bg-muted/30 py-1.5 pr-3.5 pl-2 transition-colors hover:bg-muted/50">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-primary/10 text-xs font-bold text-primary ring-1 ring-primary/20">
              {initials}
            </span>
            <div className="hidden max-w-[11rem] leading-tight sm:block">
              <p className="truncate text-sm font-semibold capitalize text-foreground">
                {user?.name || "User"}
              </p>
              <p className="truncate text-[11px] text-muted-foreground">
                {user?.email || "Signed in"}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onLogout}
            aria-label="Log out"
            title="Log out"
            className="flex h-10 items-center justify-center gap-2 rounded-xl border border-border/80 px-3 text-muted-foreground transition-all hover:border-destructive/30 hover:bg-destructive/10 hover:text-destructive focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            <LogOut className="h-4 w-4" />
            <span className="hidden text-xs font-semibold sm:inline">Logout</span>
          </button>
        </div>
      </div>
    </header>
  );
}
