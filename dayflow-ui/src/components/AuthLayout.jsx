import { Link } from "@tanstack/react-router";
import { CheckSquare, CheckCircle, ShieldCheck, Sparkles } from "lucide-react";

/** Shared shell for Login / Sign Up / Forgot Password pages. */
export default function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="flex min-h-screen bg-background">
      {/* Left side hero panel (Desktop) */}
      <div className="relative hidden w-1/2 flex-col justify-between overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-primary/90 p-12 text-white lg:flex">
        {/* Decorative background glow */}
        <div className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-primary/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />

        <div className="relative z-10 flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary text-primary-foreground shadow-lg shadow-primary/30">
            <CheckSquare className="h-5.5 w-5.5" />
          </span>
          <div>
            <span className="text-xl font-bold tracking-tight">Dayflow</span>
            <span className="ml-2 rounded-full bg-primary/20 px-2 py-0.5 text-xs font-semibold text-primary-foreground border border-primary/30">
              PRO
            </span>
          </div>
        </div>

        <div className="relative z-10 my-auto max-w-lg space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white/90 backdrop-blur-md border border-white/10">
            <Sparkles className="h-3.5 w-3.5 text-primary" /> Next-Gen Productivity Workspace
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-white leading-tight">
            Master your daily schedule with clarity.
          </h1>
          <p className="text-base text-slate-300 leading-relaxed">
            Organize tasks, set priority levels, track daily completion metrics, and generate
            instant PDF summaries with ease.
          </p>

          <div className="space-y-3 pt-2">
            {[
              "Date-based task scheduling & filtering",
              "Visual priority indicators (High, Medium, Low)",
              "One-click PDF reporting & export",
              "Encrypted JWT authentication & security",
            ].map((feature, idx) => (
              <div key={idx} className="flex items-center gap-3 text-sm font-medium text-slate-200">
                <CheckCircle className="h-4.5 w-4.5 text-primary shrink-0" />
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 rounded-2xl border border-white/10 bg-white/5 p-4.5 backdrop-blur-md">
          <p className="text-xs italic text-slate-300">
            "Dayflow completely changed how I organize my daily tasks. Clean, lightning fast, and
            reliable."
          </p>
          <div className="mt-2.5 flex items-center justify-between text-xs font-semibold text-white/80">
            <span>Portfolio Task Manager</span>
            <span className="flex items-center gap-1 text-primary">
              <ShieldCheck className="h-3.5 w-3.5" /> Verified REST API
            </span>
          </div>
        </div>
      </div>

      {/* Right side auth form */}
      <div className="flex flex-1 flex-col items-center justify-center px-4 py-10 sm:px-6 lg:px-8">
        <div className="w-full max-w-md">
          <div className="mb-8 text-center lg:hidden">
            <Link to="/login" className="inline-flex items-center gap-2.5">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary text-sm font-bold text-primary-foreground shadow-md">
                <CheckSquare className="h-5 w-5" />
              </span>
              <span className="text-xl font-bold tracking-tight text-foreground">Dayflow</span>
            </Link>
          </div>

          <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-card transition-all sm:p-8">
            <h2 className="text-2xl font-extrabold tracking-tight text-foreground">{title}</h2>
            <p className="mt-1.5 text-sm text-muted-foreground">{subtitle}</p>
            <div className="mt-6">{children}</div>
          </div>

          {footer && <div className="mt-6 text-center text-sm text-muted-foreground">{footer}</div>}
        </div>
      </div>
    </div>
  );
}

export const authInputClass =
  "w-full rounded-xl border border-border/80 bg-surface px-3.5 py-2.5 text-sm font-medium text-foreground placeholder:text-muted-foreground/70 transition-all hover:border-border focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none";

export const authLabelClass = "text-xs font-bold uppercase tracking-wider text-muted-foreground";

export const authButtonClass =
  "w-full rounded-xl bg-primary px-4 py-3 text-sm font-bold text-primary-foreground shadow-md shadow-primary/20 transition-all hover:opacity-95 hover:shadow-lg disabled:opacity-60 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none";
