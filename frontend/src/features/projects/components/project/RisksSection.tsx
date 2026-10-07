import { formatMdl } from "@/lib/money";
import type { ProjectDetail } from "../../types";
import { Section } from "./Section";

interface IProps {
  project: ProjectDetail;
}

export const RisksSection = ({ project }: IProps) => {
  if (project.risks.length === 0) return null;

  return (
    <Section
      id="riscuri"
      title="Riscuri financiare"
      description="Rezerva de 18% acoperă riscurile evaluate, dar nu un scenariu extrem (două riscuri majore simultan)."
    >
      <div className="space-y-2">
        {project.risks.map((risk) => (
          <details key={risk.name} className="rounded-xl border px-4 py-3 text-sm">
            <summary className="flex cursor-pointer flex-wrap items-baseline justify-between gap-x-3">
              <span className="font-medium">{risk.name}</span>
              <span className="text-xs text-muted-foreground">
                probabilitate {risk.probability_pct}% · impact{" "}
                {formatMdl(risk.impact_amount)}
              </span>
            </summary>
            <p className="mt-2 text-muted-foreground">
              <strong>Soluție:</strong> {risk.mitigation}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Rezervă necesară (valoare așteptată):{" "}
              {formatMdl(risk.reserve_needed)}
            </p>
          </details>
        ))}
      </div>
    </Section>
  );
};
