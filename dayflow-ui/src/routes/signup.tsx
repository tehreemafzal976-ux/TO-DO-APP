import { createFileRoute } from "@tanstack/react-router";
import SignUp from "@/pages/SignUp";

export const Route = createFileRoute("/signup")({
  head: () => ({
    meta: [
      { title: "Sign Up — To-Do List" },
      {
        name: "description",
        content: "Create your To-Do List account and start organizing your tasks today.",
      },
      { property: "og:title", content: "Sign Up — To-Do List" },
      {
        property: "og:description",
        content: "Create your To-Do List account and start organizing your tasks today.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SignUp,
});
