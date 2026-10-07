import { createFileRoute } from "@tanstack/react-router";
import { DonatePage } from "@/features/projects/components";

// The underscore after "project" keeps this page from nesting inside the project page
export const Route = createFileRoute("/project_/$projectId/donate")({
  component: DonatePage,
});
