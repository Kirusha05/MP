import { createFileRoute } from "@tanstack/react-router";
import { ExplorePage } from "@/features/explore/components";

export const Route = createFileRoute("/explore")({
  component: ExplorePage,
});
