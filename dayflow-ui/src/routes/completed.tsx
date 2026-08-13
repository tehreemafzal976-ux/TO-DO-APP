import { createFileRoute } from "@tanstack/react-router";
import Dashboard from "@/pages/Dashboard";

export const Route = createFileRoute("/completed")({
  head: () => ({
    meta: [
      { title: "Completed — To-Do List" },
      { name: "description", content: "Look back at every task you have already finished." },
      { property: "og:title", content: "Completed — To-Do List" },
      { property: "og:description", content: "Look back at every task you have already finished." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <Dashboard view="completed" />,
});
