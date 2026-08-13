import { createFileRoute, redirect } from "@tanstack/react-router";

// "/" simply sends people to the login page for now.
export const Route = createFileRoute("/")({
  beforeLoad: () => {
    throw redirect({ to: "/login" });
  },
});
