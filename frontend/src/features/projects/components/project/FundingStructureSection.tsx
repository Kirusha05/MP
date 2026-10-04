import { formatEurApprox, formatMdl } from "@/lib/money";
import type { ProjectDetail } from "../../types";
import { FUNDING_SOURCE_STATUS_LABEL, pctOf } from "../../utils";
import { Section } from "./Section";

const COLORS = [
  "bg-[#2a4239]",
  "bg-[#4d7364]",
  "bg-[#7fa395]",
  "bg-[#b6c9bf]",
  "bg-[#c9a85c]",
  "bg-[#d9c48f]",
  "bg-[#9aa5a0]",
];

interface IProps {
  project: ProjectDetail;
}

export const FundingStructureSection = ({ project }: IProps) => {
  const total = project.funding_sources.reduce((s, f) => s + f.planned_amount, 0);
  if (project.funding_sources.length === 0) return null;

  return (
    <Section
      id="finantare"
      title="Structura finanțării"
      description="Sursele planificate. Niciun finanțator nu a confirmat încă, cu excepția donațiilor primite pe această pagină."
    >
      <div className="flex h-4 overflow-hidden rounded-full">
        {project.funding_sources.map((source, index) => (
          <div
            key={source.name}
            title={source.name}
            className={COLORS[index % COLORS.length]}
            style={{ width: `${pctOf(source.planned_amount, total)}%` }}
          />
        ))}
      </div>

      <ul className="mt-4 space-y-3">
        {project.funding_sources.map((source, index) => (
          <li key={source.name} className="flex gap-3 text-sm">
            <span
              className={`mt-1.5 h-3 w-3 shrink-0 rounded-sm ${COLORS[index % COLORS.length]}`}
            />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                <span className="font-medium">{source.name}</span>
                <span className="font-semibold">
                  {formatMdl(source.planned_amount)} ·{" "}
                  {pctOf(source.planned_amount, total).toFixed(1)}%
                </span>
              </div>
              <p className="text-xs text-muted-foreground">
                {formatEurApprox(source.planned_amount, project.eur_rate)} ·{" "}
                {FUNDING_SOURCE_STATUS_LABEL[source.status]}
                {source.secured_amount > 0 &&
                  ` · asigurat ${formatMdl(source.secured_amount)}`}
              </p>
              {source.conditions && (
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {source.conditions}
                </p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
};
