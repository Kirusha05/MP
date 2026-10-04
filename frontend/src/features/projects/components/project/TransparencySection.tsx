import { formatMdl } from "@/lib/money";
import type { ProjectDetail } from "../../types";
import { CATEGORY_STATUS_LABEL } from "../../utils";
import { Section } from "./Section";

interface IProps {
  project: ProjectDetail;
}

export const TransparencySection = ({ project }: IProps) => {
  const categories = project.budget_categories;
  if (categories.length === 0) return null;

  const sum = (pick: (c: (typeof categories)[number]) => number) =>
    categories.reduce((total, category) => total + pick(category), 0);

  const documentsFor = (key: string) =>
    project.documents.filter((document) => document.category_key === key);

  return (
    <Section
      id="transparenta"
      title="Transparență financiară"
      description="Fiecare cheltuială se publică cu factură, contract și fotografie. Actualizare lunară, raport trimestrial, audit extern anual."
    >
      <div className="overflow-x-auto rounded-xl border">
        <table className="w-full min-w-[640px] text-sm">
          <thead>
            <tr className="bg-muted text-left text-xs text-muted-foreground">
              <th className="px-3 py-2 font-medium">Categorie</th>
              <th className="px-3 py-2 text-right font-medium">Buget</th>
              <th className="px-3 py-2 text-right font-medium">Strâns</th>
              <th className="px-3 py-2 text-right font-medium">Cheltuit</th>
              <th className="px-3 py-2 text-right font-medium">Rămas</th>
              <th className="px-3 py-2 font-medium">Stadiu</th>
              <th className="px-3 py-2 font-medium">Documente</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((category) => {
              const documents = documentsFor(category.key);
              return (
                <tr key={category.key} className="border-t">
                  <td className="px-3 py-2 font-medium">{category.name}</td>
                  <td className="px-3 py-2 text-right whitespace-nowrap">
                    {formatMdl(category.budget_amount)}
                  </td>
                  <td className="px-3 py-2 text-right whitespace-nowrap">
                    {formatMdl(category.collected_amount)}
                  </td>
                  <td className="px-3 py-2 text-right whitespace-nowrap">
                    {formatMdl(category.spent_amount)}
                  </td>
                  <td className="px-3 py-2 text-right whitespace-nowrap">
                    {formatMdl(category.budget_amount - category.spent_amount)}
                  </td>
                  <td className="px-3 py-2">
                    {CATEGORY_STATUS_LABEL[category.status]}
                  </td>
                  <td className="px-3 py-2 text-xs">
                    {documents.length > 0 ? (
                      documents.map((document) => (
                        <a
                          key={document.url}
                          href={document.url}
                          target="_blank"
                          rel="noreferrer"
                          className="block text-brand hover:underline"
                        >
                          {document.title}
                        </a>
                      ))
                    ) : (
                      <span className="text-muted-foreground">
                        {category.documents_required}
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
            <tr className="border-t bg-muted/50 font-semibold">
              <td className="px-3 py-2">Total</td>
              <td className="px-3 py-2 text-right whitespace-nowrap">
                {formatMdl(sum((c) => c.budget_amount))}
              </td>
              <td className="px-3 py-2 text-right whitespace-nowrap">
                {formatMdl(sum((c) => c.collected_amount))}
              </td>
              <td className="px-3 py-2 text-right whitespace-nowrap">
                {formatMdl(sum((c) => c.spent_amount))}
              </td>
              <td className="px-3 py-2 text-right whitespace-nowrap">
                {formatMdl(sum((c) => c.budget_amount - c.spent_amount))}
              </td>
              <td colSpan={2} />
            </tr>
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-xs text-muted-foreground">
        „Strâns” include doar donațiile pentru care donatorul a ales o categorie;
        donațiile generale sunt în totalul proiectului.
      </p>
    </Section>
  );
};
