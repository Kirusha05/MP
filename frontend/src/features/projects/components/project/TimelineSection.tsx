import { formatMdl } from "@/lib/money";
import type { ProjectDetail } from "../../types";
import { PHASE_STATUS_LABEL, formatDate } from "../../utils";
import { Section } from "./Section";

interface IProps {
  project: ProjectDetail;
}

export const TimelineSection = ({ project }: IProps) => {
  const phases = [...project.phases].sort((a, b) => a.order - b.order);
  const totalMonths = project.estimated_duration_months ?? 24;

  const worksStart = project.works_actual_start ?? project.works_planned_start;
  const worksEnd = project.works_actual_end ?? project.works_planned_end;

  return (
    <Section id="calendar" title="Calendar">
      <div className="mb-5 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border p-4 text-sm">
          <p className="font-semibold">Colectarea de fonduri</p>
          <p className="mt-1 text-muted-foreground">
            {formatDate(project.fundraising_starts_at)} –{" "}
            {formatDate(project.fundraising_deadline)}
          </p>
        </div>
        <div className="rounded-xl border p-4 text-sm">
          <p className="font-semibold">Lucrările de restaurare</p>
          <p className="mt-1 text-muted-foreground">
            {worksStart
              ? `${formatDate(worksStart)} – ${formatDate(worksEnd) ?? "în curs"}`
              : `Data de start: după atingerea pragului de finanțare (${project.estimated_duration_months ?? "?"} luni estimat)`}
          </p>
        </div>
      </div>

      {phases.length > 0 && (
        <ol className="space-y-2">
          {phases.map((phase) => {
            const start = phase.start_month ?? 1;
            const end = phase.end_month ?? start;
            return (
              <li key={phase.order} className="text-sm">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                  <span className="font-medium">
                    {phase.order}. {phase.name}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    luna {start}
                    {end !== start ? `–${end}` : ""} ·{" "}
                    {PHASE_STATUS_LABEL[phase.status]}
                    {phase.budget_amount > 0 &&
                      ` · ${formatMdl(phase.budget_amount)}`}
                  </span>
                </div>
                <div className="relative mt-1 h-2 rounded-full bg-brand/10">
                  <div
                    className="absolute h-2 rounded-full bg-brand"
                    style={{
                      left: `${((start - 1) / totalMonths) * 100}%`,
                      width: `${Math.max(((end - start + 1) / totalMonths) * 100, 2)}%`,
                    }}
                  />
                </div>
                {phase.activities && (
                  <p className="mt-1 text-xs text-muted-foreground">
                    {phase.activities}
                  </p>
                )}
              </li>
            );
          })}
        </ol>
      )}
    </Section>
  );
};
