import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, MailCheck, Mail } from "lucide-react";

import AuthLayout, {
  authButtonClass,
  authInputClass,
  authLabelClass,
} from "@/components/AuthLayout";
import ErrorMessage from "@/components/ErrorMessage";
import * as authService from "@/services/authService";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await authService.requestPasswordReset(email);
      setSent(true);
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title="Reset Password"
      subtitle="Enter your account email and we'll send password recovery instructions."
    >
      {sent ? (
        <div className="space-y-4">
          <div className="flex items-start gap-3 rounded-2xl border border-primary/20 bg-primary/10 p-4 text-primary">
            <MailCheck className="mt-0.5 h-5 w-5 shrink-0" />
            <p className="text-sm font-medium">
              If <span className="font-bold">{email}</span> is registered, a reset link will be sent
              shortly.
            </p>
          </div>
          <Link
            to="/login"
            className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            Return to Login
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <ErrorMessage title="Password reset notice" message={error} />}

          <div className="space-y-1.5">
            <label htmlFor="reset-email" className={authLabelClass}>
              Email Address
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                id="reset-email"
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="name@company.com"
                className={`${authInputClass} pl-10`}
              />
            </div>
          </div>

          <button type="submit" disabled={submitting} className={authButtonClass}>
            {submitting ? "Sending link..." : "Send Password Reset Link"}
          </button>

          <div className="pt-2 text-center">
            <Link
              to="/login"
              className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Login
            </Link>
          </div>
        </form>
      )}
    </AuthLayout>
  );
}
