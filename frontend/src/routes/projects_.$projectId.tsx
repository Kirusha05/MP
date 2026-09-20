import { createFileRoute } from "@tanstack/react-router";
import { ProjectPage } from "@/features/projects/components";

export const Route = createFileRoute("/projects_/$projectId")({
  component: ProjectPage,
});
