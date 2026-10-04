import { createFileRoute } from "@tanstack/react-router";
import { ProjectPage } from "@/features/projects/components";

export const Route = createFileRoute("/project/$projectId")({
  component: ProjectPage,
});
