import { createFileRoute } from "@tanstack/react-router";
import Dashboard from "@/pages/Dashboard";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard — To-Do List" },
      {
        name: "description",
        content: "Your To-Do List dashboard: add, edit, filter and complete tasks by date.",
      },
      { property: "og:title", content: "Dashboard — To-Do List" },
      {
        property: "og:description",
        content: "Your To-Do List dashboard: add, edit, filter and complete tasks by date.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <Dashboard view="dashboard" />,
});
