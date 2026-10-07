import { createFileRoute } from "@tanstack/react-router";
import { MyContributionsPage } from "@/features/projects/components";

export const Route = createFileRoute("/my-contributions")({
  component: MyContributionsPage,
});
