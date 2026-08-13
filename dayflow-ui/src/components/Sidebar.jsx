import { Link } from "@tanstack/react-router";
import { X, LogOut, CheckSquare, Layers } from "lucide-react";

/**
 * Desktop sidebar + mobile slide-over navigation.
 * `navItems` is shared with navbar.
 */
export default function Sidebar({ navItems, mobileOpen, onCloseMobile, onLogout }) {
  const list = (
    <nav className="flex flex-col gap-1.5">
      {navItems.map((item) => {
        const Icon = item.icon;
        return (
          <Link
            key={item.id}
            to={item.to}
            onClick={onCloseMobile}
            activeProps={{
              className:
                "bg-accent text-accent-foreground font-semibold shadow-xs ring-1 ring-accent-foreground/10",
            }}
            inactiveProps={{
              className: "text-muted-foreground hover:bg-muted/70 hover:text-foreground",
            }}
            className="group flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all"
          >
            <Icon className="h-4.5 w-4.5 shrink-0 transition-transform group-hover:scale-110" />
            <span className="truncate">{item.label}</span>
            {item.count != null && (
              <span className="ml-auto rounded-lg bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary transition-colors group-hover:bg-primary/20">
                {item.count}
              </span>
            )}
          </Link>
        );
      })}

      <div className="my-2 border-t border-sidebar-border/60" />

      <button
        type="button"
        onClick={onLogout}
        className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-muted-foreground transition-all hover:bg-destructive/10 hover:text-destructive focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
      >
        <LogOut className="h-4.5 w-4.5 shrink-0" />
        Logout
      </button>
    </nav>
  );

  return (
    <>
      <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] w-64 shrink-0 border-r border-sidebar-border/80 bg-sidebar/50 px-4 py-6 backdrop-blur-sm lg:block">
        <div className="mb-4 px-3 flex items-center justify-between">
          <p className="text-[11px] font-bold tracking-wider text-muted-foreground uppercase">
            Navigation
          </p>
          <Layers className="h-3.5 w-3.5 text-muted-foreground" />
        </div>
        {list}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-foreground/40 backdrop-blur-sm transition-opacity"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="absolute inset-y-0 left-0 flex w-[min(18rem,85vw)] flex-col bg-sidebar px-4 py-5 shadow-2xl transition-transform">
            <div className="mb-6 flex items-center justify-between border-b border-sidebar-border pb-4">
              <div className="flex items-center gap-2.5">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-xs font-bold text-primary-foreground">
                  <CheckSquare className="h-4 w-4" />
                </span>
                <span className="text-base font-bold tracking-tight text-foreground">Dayflow</span>
              </div>
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Close navigation menu"
                className="grid h-8 w-8 place-items-center rounded-lg border border-border text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {list}
          </div>
        </div>
      )}
    </>
  );
}
