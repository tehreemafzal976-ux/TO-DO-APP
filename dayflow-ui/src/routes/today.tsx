import { createFileRoute } from "@tanstack/react-router";
import Dashboard from "@/pages/Dashboard";

export const Route = createFileRoute("/today")({
  head: () => ({
    meta: [
      { title: "Today — To-Do List" },
      { name: "description", content: "See everything you planned for the selected day." },
      { property: "og:title", content: "Today — To-Do List" },
      { property: "og:description", content: "See everything you planned for the selected day." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <Dashboard view="today" />,
});
