import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { formatEurApprox, formatMdl } from "@/lib/money";
import type { ProjectDetail } from "../../types";
import { BASIS_LABEL } from "../../utils";
import { Section } from "./Section";

interface IProps {
  project: ProjectDetail;
}

export const BudgetSection = ({ project }: IProps) => {
  const [openKey, setOpenKey] = useState<string | null>(null);

  const directCost = (items: { total: number }[]) =>
    items.reduce((sum, item) => sum + item.total, 0);

  return (
    <Section
      id="buget"
      title="Bugetul"
      description="Toate cifrele sunt estimări preliminare (±25–30%). Fiecare linie arată dacă este confirmată, estimată sau o ipoteză."
    >
      {project.disclaimer && (
        <p className="mb-5 rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-900">
          <strong>Avertisment.</strong> {project.disclaimer}
        </p>
      )}

      {project.scenarios.length > 0 && (
        <div className="mb-6 grid gap-3 sm:grid-cols-3">
          {project.scenarios.map((scenario) => (
            <div
              key={scenario.key}
              className={`rounded-xl border p-4 ${scenario.recommended ? "border-brand bg-brand/5" : ""}`}
            >
              <p className="text-sm font-semibold">
                {scenario.label}
                {scenario.recommended && (
                  <span className="ml-2 rounded-full bg-brand px-2 py-0.5 text-[10px] text-white">
                    recomandat
                  </span>
                )}
              </p>
              <p className="mt-2 text-lg font-bold text-brand">
                {formatMdl(scenario.amount)}
              </p>
              <p className="text-xs text-muted-foreground">
                {formatEurApprox(scenario.amount, project.eur_rate)}
              </p>
              <p className="mt-2 text-xs text-muted-foreground">
                {scenario.description}
              </p>
            </div>
          ))}
        </div>
      )}

      <div className="divide-y rounded-xl border">
        {project.budget_categories.map((category) => {
          const isOpen = openKey === category.key;
          const hasItems = category.items.length > 0;

          return (
            <div key={category.key}>
              <button
                type="button"
                disabled={!hasItems}
                aria-expanded={isOpen}
                onClick={() => setOpenKey(isOpen ? null : category.key)}
                className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left disabled:cursor-default"
              >
                <span className="flex items-center gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-brand/10 text-xs font-bold text-brand">
                    {category.key}
                  </span>
                  <span className="font-medium">{category.name}</span>
                </span>
                <span className="flex items-center gap-3">
                  <span className="text-right text-sm font-semibold">
                    {formatMdl(category.budget_amount)}
                    <span className="block text-xs font-normal text-muted-foreground">
                      {(
                        (category.budget_amount / project.target_amount) *
                        100
                      ).toFixed(1)}
                      % din buget
                    </span>
                  </span>
                  {hasItems && (
                    <ChevronDown
                      size={16}
                      className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
                    />
                  )}
                </span>
              </button>

              {isOpen && (
                <div className="overflow-x-auto bg-muted/30 px-4 pb-4">
                  <table className="w-full min-w-[520px] text-sm">
                    <thead>
                      <tr className="text-left text-xs text-muted-foreground">
                        <th className="py-2 font-medium">Lucrare</th>
                        <th className="py-2 text-right font-medium">Cantitate</th>
                        <th className="py-2 text-right font-medium">Cost unitar</th>
                        <th className="py-2 text-right font-medium">Total</th>
                        <th className="py-2 pl-3 font-medium">Bază</th>
                      </tr>
                    </thead>
                    <tbody>
                      {category.items.map((item) => (
                        <tr key={item.name} className="border-t">
                          <td className="py-2 pr-2">
                            <p className="font-medium">{item.name}</p>
                            <p className="text-xs text-muted-foreground">
                              {item.description}
                            </p>
                          </td>
                          <td className="py-2 text-right whitespace-nowrap">
                            {item.quantity} {item.unit}
                          </td>
                          <td className="py-2 text-right whitespace-nowrap">
                            {formatMdl(item.unit_cost)}
                          </td>
                          <td className="py-2 text-right font-semibold whitespace-nowrap">
                            {formatMdl(item.total)}
                          </td>
                          <td className="py-2 pl-3 text-xs">
                            {BASIS_LABEL[item.basis]}
                          </td>
                        </tr>
                      ))}
                      <tr className="border-t font-semibold">
                        <td className="py-2" colSpan={3}>
                          Cost direct (fără regie, rezervă, TVA)
                        </td>
                        <td className="py-2 text-right whitespace-nowrap">
                          {formatMdl(directCost(category.items))}
                        </td>
                        <td />
                      </tr>
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-4 space-y-1 text-sm">
        {project.budget_adjustments.map((adjustment) => (
          <p key={adjustment.key} className="flex justify-between text-muted-foreground">
            <span>
              {adjustment.label}
              {adjustment.percent ? ` (${adjustment.percent}%)` : ""}
            </span>
            <span>{formatMdl(adjustment.amount)}</span>
          </p>
        ))}
        <p className="flex justify-between border-t pt-2 text-base font-bold">
          <span>Buget total</span>
          <span>
            {formatMdl(project.target_amount)}{" "}
            <span className="text-xs font-normal text-muted-foreground">
              {formatEurApprox(project.target_amount, project.eur_rate)}
            </span>
          </span>
        </p>
        <p className="text-xs text-muted-foreground">
          Sumele per categorie includ regia, rezerva și TVA, iar costurile
          directe sunt detaliate pe linii. Curs: 1 EUR ={" "}
          {project.eur_rate.toString().replace(".", ",")} MDL (
          {project.rate_date}).
        </p>
      </div>
    </Section>
  );
};
