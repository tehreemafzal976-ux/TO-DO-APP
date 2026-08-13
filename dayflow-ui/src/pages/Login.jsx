import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Eye, EyeOff, Mail, Lock } from "lucide-react";

import AuthLayout, {
  authButtonClass,
  authInputClass,
  authLabelClass,
} from "@/components/AuthLayout";
import ErrorMessage from "@/components/ErrorMessage";
import * as authService from "@/services/authService";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "", remember: true });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const setField = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await authService.login({ email: form.email, password: form.password });
      navigate({ to: "/dashboard" });
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to your account to manage your daily tasks."
      footer={
        <>
          Don't have an account?{" "}
          <Link to="/signup" className="font-bold text-primary hover:underline">
            Sign up for free
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && <ErrorMessage title="Authentication failed" message={error} />}

        <div className="space-y-1.5">
          <label htmlFor="login-email" className={authLabelClass}>
            Email Address
          </label>
          <div className="relative">
            <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              id="login-email"
              type="email"
              required
              value={form.email}
              onChange={(event) => setField("email", event.target.value)}
              placeholder="name@company.com"
              className={`${authInputClass} pl-10`}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="login-password" className={authLabelClass}>
            Password
          </label>
          <div className="relative">
            <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              id="login-password"
              type={showPassword ? "text" : "password"}
              required
              value={form.password}
              onChange={(event) => setField("password", event.target.value)}
              placeholder="••••••••"
              className={`${authInputClass} pr-11 pl-10`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute top-1/2 right-2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <label className="inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground cursor-pointer">
            <input
              type="checkbox"
              checked={form.remember}
              onChange={(event) => setField("remember", event.target.checked)}
              className="h-4 w-4 rounded border-border accent-primary cursor-pointer"
            />
            Remember me
          </label>
          <Link to="/forgot-password" className="text-xs font-bold text-primary hover:underline">
            Forgot password?
          </Link>
        </div>

        <button type="submit" disabled={submitting} className={authButtonClass}>
          {submitting ? "Signing in..." : "Sign In to Dashboard"}
        </button>
      </form>
    </AuthLayout>
  );
}
