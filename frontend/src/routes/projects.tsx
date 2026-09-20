import { createFileRoute } from "@tanstack/react-router";
import { ProjectsPage, eventsSearchSchema } from "@/features/projects/components";

export const Route = createFileRoute("/projects")({
  validateSearch: eventsSearchSchema,
  component: ProjectsPage,
});
