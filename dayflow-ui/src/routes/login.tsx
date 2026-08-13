import { createFileRoute } from "@tanstack/react-router";
import Login from "@/pages/Login";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Login — To-Do List" },
      {
        name: "description",
        content: "Sign in to To-Do List to manage your daily tasks and stay productive.",
      },
      { property: "og:title", content: "Login — To-Do List" },
      {
        property: "og:description",
        content: "Sign in to To-Do List to manage your daily tasks and stay productive.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Login,
});
