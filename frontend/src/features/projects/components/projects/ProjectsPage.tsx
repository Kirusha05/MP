import { useNavigate } from "@tanstack/react-router";
import { z } from "zod";
import { Route } from "@/routes/projects";
import { useGetProjects } from "@/features/projects/hooks/useGetProjects";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui";
import { Layers, Loader2, Plus, Ticket } from "lucide-react";
import { useIsAdmin } from "@/features/common/auth/hooks/useIsAdmin";

export const eventsSearchSchema = z.object({
  event_type: z.enum(["tiered", "seated"]).optional().catch(undefined),
});

const FILTERS = [
  { label: "All", value: undefined },
  { label: "Seated", value: "seated" as const },
  { label: "Tiered", value: "tiered" as const },
] as const;

export function ProjectsPage() {
  const navigate = useNavigate();
  const { event_type } = Route.useSearch();
  const {
    data: projects,
    isPending,
    isFetching,
    isError,
    error,
  } = useGetProjects(event_type);
  const isAdmin = useIsAdmin();

  return (
    <div className="space-y-6 container mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Proiecte</h1>
        {isAdmin && (
          <Button
            className="cursor-pointer"
            onClick={() => navigate({ to: "/projects/create" })}
          >
            <Plus className="h-4 w-4" />
            New
          </Button>
        )}
      </div>

      {/* Loading skeleton cards */}
      {/* {isPending && (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 7 }).map((_, i) => (
            <div
              key={i}
              className="overflow-hidden rounded-xl ring-1 ring-foreground/10"
            >
              <Skeleton className="aspect-[16/9] w-full rounded-none" />
              <div className="space-y-3 p-4">
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-4 w-2/3" />
              </div>
            </div>
          ))}
        </div>
      )} */}

      {isError && <div>An error has occured: {error.message}</div>}

      {projects && !projects.length && (
        <p>
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="mb-4 rounded-full bg-muted p-3">
              <Layers className="h-8 w-8 text-muted-foreground" />
            </div>

            <p className="font-medium">No projects found</p>

            <p className="mt-1 text-sm text-muted-foreground">
              There are no projects corresponding to your search
            </p>
          </div>
        </p>
      )}

      {/* Background fetching spinner */}
      {!isPending && isFetching && (
        <div className="fixed bottom-4 right-4 z-50">
          <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
        </div>
      )}
    </div>
  );
}
