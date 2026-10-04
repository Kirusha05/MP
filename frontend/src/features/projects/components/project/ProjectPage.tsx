import { Link } from "@tanstack/react-router";
import { AlertCircle, ArrowLeft } from "lucide-react";
import { Route } from "@/routes/project.$projectId";
import { Skeleton } from "@/components/ui";
import { useState } from "react";
import { Pencil } from "lucide-react";
import { useIsAdmin } from "@/features/common/auth/hooks/useIsAdmin";
import { Button } from "@/components/ui";
import { ProjectFormDialog } from "../ProjectFormDialog";
import { useGetProject } from "../../hooks/useGetProject";
import { AboutSection } from "./AboutSection";
import { BudgetSection } from "./BudgetSection";
import { DonorsSection } from "./DonorsSection";
import { FundingStructureSection } from "./FundingStructureSection";
import { ProjectFundingCard } from "./ProjectFundingCard";
import { ProjectPlaceHeader } from "./ProjectPlaceHeader";
import { RisksSection } from "./RisksSection";
import { SourcesSection } from "./SourcesSection";
import { TimelineSection } from "./TimelineSection";
import { TransparencySection } from "./TransparencySection";

export function ProjectPage() {
  const { projectId } = Route.useParams();
  const { data: project, isPending, isError, error } = useGetProject(projectId);
  const isAdmin = useIsAdmin();
  const [isEditing, setIsEditing] = useState(false);

  if (isPending) {
    return (
      <div className="container mx-auto grid gap-8 px-4 py-8 lg:grid-cols-[1fr_340px]">
        <div className="space-y-4">
          <Skeleton className="h-10 w-2/3" />
          <Skeleton className="aspect-video w-full" />
          <Skeleton className="h-24 w-full" />
        </div>
        <Skeleton className="h-80 w-full" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="container mx-auto flex flex-col items-center gap-3 px-4 py-20 text-center">
        <AlertCircle className="h-8 w-8 text-destructive" />
        <p className="font-semibold">Nu am putut încărca proiectul.</p>
        <p className="text-sm text-muted-foreground">{error.message}</p>
        <Link to="/explore" className="text-sm font-semibold text-brand hover:underline">
          Înapoi la hartă
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Link
        to="/explore"
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-brand"
      >
        <ArrowLeft size={16} />
        Înapoi la hartă
      </Link>

      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="space-y-8">
          <ProjectPlaceHeader place={project.place} />

          <section className="border-t pt-8">
            <p className="text-xs font-semibold uppercase tracking-wide text-brand">
              Proiect de restaurare
            </p>
            <h2 className="mt-1 text-2xl font-bold">{project.title}</h2>
            <p className="mt-2 text-muted-foreground">
              {project.short_description}
            </p>
          </section>

          <AboutSection project={project} />
          <BudgetSection project={project} />
          <FundingStructureSection project={project} />
          <TransparencySection project={project} />
          <TimelineSection project={project} />
          <RisksSection project={project} />
          <DonorsSection project={project} />
          <SourcesSection project={project} />
        </div>

        {/* Floating card: sticky beside the content on desktop, first on mobile */}
        <aside className="order-first space-y-3 lg:order-last lg:sticky lg:top-[calc(7vh+1.5rem)]">
          <ProjectFundingCard project={project} />
          {isAdmin && (
            <Button variant="outline" className="w-full" onClick={() => setIsEditing(true)}>
              <Pencil />
              Editează proiectul
            </Button>
          )}
        </aside>
      </div>

      {isAdmin && isEditing && (
        <ProjectFormDialog
          project={project}
          open
          onOpenChange={(open) => {
            if (!open) setIsEditing(false);
          }}
        />
      )}
    </div>
  );
}
