import { createFileRoute, redirect } from "@tanstack/react-router";
import { CreateProject } from "@/features/projects/components";

export const Route = createFileRoute("/projects_/create")({
  component: CreateProject,
  beforeLoad: ({ context }) => {
    if (!context.auth.isAuthenticated || !context.auth.isAdmin) {
      throw redirect({
        to: '/projects'
      })
    }
  },
});
