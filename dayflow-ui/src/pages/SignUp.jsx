import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Eye, EyeOff, User, Mail, Lock } from "lucide-react";

import AuthLayout, {
  authButtonClass,
  authInputClass,
  authLabelClass,
} from "@/components/AuthLayout";
import ErrorMessage from "@/components/ErrorMessage";
import * as authService from "@/services/authService";

export default function SignUp() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const setField = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const validate = () => {
    if (!form.name.trim()) return "Please enter your full name.";
    if (!form.email.includes("@")) return "Please enter a valid email address.";
    if (form.password.length < 6) return "Password must be at least 6 characters.";
    if (form.password !== form.confirmPassword) return "Passwords do not match.";
    return "";
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }
    setError("");
    setSubmitting(true);
    try {
      await authService.register({
        name: form.name.trim(),
        email: form.email,
        password: form.password,
      });
      navigate({ to: "/dashboard" });
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title="Create Account"
      subtitle="Start organizing your daily schedule with Dayflow."
      footer={
        <>
          Already have an account?{" "}
          <Link to="/login" className="font-bold text-primary hover:underline">
            Sign in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && <ErrorMessage title="Check your details" message={error} />}

        <div className="space-y-1.5">
          <label htmlFor="signup-name" className={authLabelClass}>
            Full Name
          </label>
          <div className="relative">
            <User className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              id="signup-name"
              required
              value={form.name}
              onChange={(event) => setField("name", event.target.value)}
              placeholder="Alex Johnson"
              className={`${authInputClass} pl-10`}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="signup-email" className={authLabelClass}>
            Email Address
          </label>
          <div className="relative">
            <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              id="signup-email"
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
          <label htmlFor="signup-password" className={authLabelClass}>
            Password
          </label>
          <div className="relative">
            <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              id="signup-password"
              type={showPassword ? "text" : "password"}
              required
              value={form.password}
              onChange={(event) => setField("password", event.target.value)}
              placeholder="At least 6 characters"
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

        <div className="space-y-1.5">
          <label htmlFor="signup-confirm" className={authLabelClass}>
            Confirm Password
          </label>
          <div className="relative">
            <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              id="signup-confirm"
              type={showPassword ? "text" : "password"}
              required
              value={form.confirmPassword}
              onChange={(event) => setField("confirmPassword", event.target.value)}
              placeholder="Re-enter your password"
              className={`${authInputClass} pl-10`}
            />
          </div>
        </div>

        <button type="submit" disabled={submitting} className={authButtonClass}>
          {submitting ? "Creating account..." : "Create Free Account"}
        </button>
      </form>
    </AuthLayout>
  );
}
