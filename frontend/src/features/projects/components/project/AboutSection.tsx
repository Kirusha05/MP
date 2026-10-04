import type { ProjectDetail } from "../../types";
import { BASIS_LABEL, formatDate } from "../../utils";
import { Section } from "./Section";

interface IProps {
  project: ProjectDetail;
}

export const AboutSection = ({ project }: IProps) => {
  const { facts } = project;

  const rows: [string, string | null][] = [
    ["Suprafață construită", facts.area_built_m2 ? `≈ ${facts.area_built_m2} m² (${BASIS_LABEL[facts.area_basis].toLowerCase()})` : null],
    ["Curte", facts.yard_m2 ? `≈ ${facts.yard_m2} m²` : null],
    ["Statut de protecție", facts.protection || null],
    ["Proprietate", facts.ownership || null],
    ["Nr. cadastral", facts.cadastral_number || null],
    ["Stare actuală", facts.current_condition || null],
    ["Durata estimată a lucrărilor", project.estimated_duration_months ? `${project.estimated_duration_months} luni` : null],
    ["Raport financiar", formatDate(project.report_date)],
  ];

  return (
    <Section id="despre" title="Despre proiect">
      <p className="whitespace-pre-line leading-relaxed text-muted-foreground">
        {project.description}
      </p>

      <dl className="mt-5 divide-y rounded-xl border text-sm">
        {rows
          .filter(([, value]) => value)
          .map(([label, value]) => (
            <div key={label} className="grid grid-cols-3 gap-3 px-4 py-2.5">
              <dt className="text-muted-foreground">{label}</dt>
              <dd className="col-span-2">{value}</dd>
            </div>
          ))}
      </dl>

      {facts.elements_to_conserve.length > 0 && (
        <div className="mt-5">
          <h3 className="mb-2 text-sm font-semibold">De conservat</h3>
          <div className="flex flex-wrap gap-2">
            {facts.elements_to_conserve.map((element) => (
              <span
                key={element}
                className="rounded-full bg-brand/10 px-3 py-1 text-xs font-medium text-brand"
              >
                {element}
              </span>
            ))}
          </div>
        </div>
      )}
    </Section>
  );
};
