import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui";
import { formatMdl, formatPercent } from "@/lib/money";
import type { ProjectSummary } from "../types";
import {
  PROJECT_STATUS_LABEL,
  PROJECT_STATUS_STYLE,
  daysLeft,
} from "../utils";
import { FundingProgress } from "./FundingProgress";

interface IProps {
  project: ProjectSummary;
}

/** Compact funding block for the Explore right sidebar. */
export const ProjectFundingSummary = ({ project }: IProps) => {
  const days = daysLeft(project.fundraising_deadline);

  return (
    <div className="mt-5 rounded-xl border border-brand/20 bg-brand/5 p-4">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-sm font-semibold">Proiect de restaurare</h3>
        <span
          className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${PROJECT_STATUS_STYLE[project.status]}`}
        >
          {PROJECT_STATUS_LABEL[project.status]}
        </span>
      </div>

      <p className="mt-3 text-sm">
        <span className="text-xl font-bold text-brand">
          {formatMdl(project.collected_amount)}
        </span>{" "}
        <span className="text-muted-foreground">
          strânși din {formatMdl(project.target_amount)}
        </span>
      </p>

      <FundingProgress pct={project.progress_pct} className="mt-2" />

      <div className="mt-2 flex justify-between text-xs text-muted-foreground">
        <span>
          {formatPercent(project.progress_pct)} · {project.donors_count}{" "}
          {project.donors_count === 1 ? "donator" : "donatori"}
        </span>
        <span>
          {project.status === "fundraising" &&
            (days === null ? "Termen depășit" : `${days} zile rămase`)}
        </span>
      </div>

      <Button asChild className="mt-4 w-full bg-brand hover:bg-brand-hover">
        <Link to="/project/$projectId" params={{ projectId: project.id }}>
          Află mai multe
          <ArrowRight />
        </Link>
      </Button>
    </div>
  );
};
