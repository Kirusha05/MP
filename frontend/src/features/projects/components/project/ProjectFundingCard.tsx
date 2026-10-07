import { useNavigate } from "@tanstack/react-router";
import { useAuth0 } from "@auth0/auth0-react";
import { Button, Card, CardContent } from "@/components/ui";
import { formatEurApprox, formatMdl, formatPercent } from "@/lib/money";
import type { ProjectDetail } from "../../types";
import {
  PROJECT_STATUS_LABEL,
  PROJECT_STATUS_STYLE,
  daysLeft,
  formatDate,
  pctOf,
} from "../../utils";
import { FundingProgress } from "../FundingProgress";

interface IProps {
  project: ProjectDetail;
}

/** Floating "X strâns din Y" card with the Contribuie button. */
export const ProjectFundingCard = ({ project }: IProps) => {
  const { isAuthenticated, loginWithRedirect } = useAuth0();
  const navigate = useNavigate();

  const days = daysLeft(project.fundraising_deadline);
  const canDonate = project.status === "fundraising" && days !== null;
  const donatePath = `/project/${project.id}/donate`;

  const handleContribute = () => {
    if (!isAuthenticated) {
      // Donating requires an account; come back to the donate page after logging in
      loginWithRedirect({ appState: { returnTo: donatePath } });
      return;
    }
    navigate({
      to: "/project/$projectId/donate",
      params: { projectId: project.id },
    });
  };

  const gateTargets = [
    { pct: pctOf(project.pre_construction_cash, project.target_amount), label: "cash inițial" },
    { pct: project.min_commitment_pct, label: "angajamente ferme" },
  ].filter((target) => target.pct > 0 && target.pct <= 100);

  return (
    <Card className="gap-4 py-5 shadow-lg">
      <CardContent className="space-y-4 px-5">
        <span
          className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${PROJECT_STATUS_STYLE[project.status]}`}
        >
          {PROJECT_STATUS_LABEL[project.status]}
        </span>

        <div>
          <p className="text-3xl font-bold text-brand">
            {formatMdl(project.collected_amount)}
          </p>
          <p className="text-sm text-muted-foreground">
            strânși din {formatMdl(project.target_amount)}
          </p>
          <p className="text-xs text-muted-foreground">
            {formatEurApprox(project.collected_amount, project.eur_rate)} din{" "}
            {formatEurApprox(project.target_amount, project.eur_rate)}
          </p>
        </div>

        <div>
          <div className="relative">
            <FundingProgress pct={project.progress_pct} />
            {gateTargets.map((target) => (
              <span
                key={target.label}
                title={`Prag: ${target.pct}% – ${target.label}`}
                className="absolute -top-0.5 h-3.5 w-0.5 bg-foreground/40"
                style={{ left: `${target.pct}%` }}
              />
            ))}
          </div>
          <div className="mt-2 flex justify-between text-sm">
            <span className="font-semibold">
              {formatPercent(project.progress_pct)}
            </span>
            <span className="text-muted-foreground">
              {project.donors_count}{" "}
              {project.donors_count === 1 ? "donator" : "donatori"}
            </span>
          </div>
        </div>

        <div className="rounded-lg bg-muted px-3 py-2 text-sm">
          {project.status === "fundraising" ? (
            days === null ? (
              <span>Termenul de colectare a expirat.</span>
            ) : (
              <span>
                <strong>{days}</strong> zile rămase · până la{" "}
                {formatDate(project.fundraising_deadline)}
              </span>
            )
          ) : (
            <span>Colectarea de fonduri s-a încheiat.</span>
          )}
        </div>

        <Button
          className="w-full bg-brand hover:bg-brand-hover"
          size="lg"
          disabled={!canDonate}
          onClick={handleContribute}
        >
          Contribuie
        </Button>
        <p className="text-center text-xs text-muted-foreground">
          Donațiile sunt finale și nu se rambursează.
        </p>
      </CardContent>
    </Card>
  );
};
