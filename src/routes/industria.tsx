import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/industria")({
  beforeLoad: () => {
    throw redirect({ to: "/servicios" });
  },
  component: () => null,
});
