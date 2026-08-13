import { createFileRoute } from "@tanstack/react-router";
import Dashboard from "@/pages/Dashboard";

export const Route = createFileRoute("/upcoming")({
  head: () => ({
    meta: [
      { title: "Upcoming — To-Do List" },
      { name: "description", content: "Review the tasks scheduled after the selected day." },
      { property: "og:title", content: "Upcoming — To-Do List" },
      {
        property: "og:description",
        content: "Review the tasks scheduled after the selected day.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <Dashboard view="upcoming" />,
});
