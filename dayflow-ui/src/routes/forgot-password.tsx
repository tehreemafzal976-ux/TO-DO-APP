import { createFileRoute } from "@tanstack/react-router";
import ForgotPassword from "@/pages/ForgotPassword";

export const Route = createFileRoute("/forgot-password")({
  head: () => ({
    meta: [
      { title: "Forgot Password — To-Do List" },
      {
        name: "description",
        content: "Request a password reset link for your To-Do List account.",
      },
      { property: "og:title", content: "Forgot Password — To-Do List" },
      {
        property: "og:description",
        content: "Request a password reset link for your To-Do List account.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ForgotPassword,
});
