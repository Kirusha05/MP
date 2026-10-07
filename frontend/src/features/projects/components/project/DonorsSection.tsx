import { Link } from "@tanstack/react-router";
import { formatMdl } from "@/lib/money";
import { useGetDonations } from "../../hooks/useGetDonations";
import type { ProjectDetail } from "../../types";
import { formatDate } from "../../utils";
import { Section } from "./Section";

interface IProps {
  project: ProjectDetail;
}

export const DonorsSection = ({ project }: IProps) => {
  const { data: donations } = useGetDonations(project.id);
  const categoryName = (key: string) =>
    project.budget_categories.find((category) => category.key === key)?.name;

  return (
    <Section id="donatori" title="Cum contribui">
      {project.donation_tiers.length > 0 && (
        <ul className="mb-6 grid gap-2 sm:grid-cols-2">
          {project.donation_tiers.map((tier) => (
            <li key={tier.amount} className="rounded-xl border px-4 py-3 text-sm">
              <p className="font-bold text-brand">{formatMdl(tier.amount)}</p>
              <p className="text-xs text-muted-foreground">{tier.equivalent}</p>
            </li>
          ))}
        </ul>
      )}
      <p className="mb-6 text-xs text-muted-foreground">
        Sumele sunt contribuții proporționale, nu plata integrală a unui element.{" "}
        {project.status === "fundraising" && (
          <Link
            to="/project/$projectId/donate"
            params={{ projectId: project.id }}
            className="font-semibold text-brand hover:underline"
          >
            Contribuie acum
          </Link>
        )}
      </p>

      <h3 className="mb-2 text-sm font-semibold">Ultimii donatori</h3>
      {donations && donations.length > 0 ? (
        <ul className="divide-y rounded-xl border text-sm">
          {donations.map((donation) => (
            <li key={donation.id} className="px-4 py-2.5">
              <div className="flex justify-between gap-3">
                <span className="font-medium">{donation.display_name}</span>
                <span className="font-semibold">{formatMdl(donation.amount)}</span>
              </div>
              <p className="text-xs text-muted-foreground">
                {formatDate(donation.created_at)}
                {categoryName(donation.category_key) &&
                  ` · ${categoryName(donation.category_key)}`}
              </p>
              {donation.message && (
                <p className="mt-1 text-xs italic">„{donation.message}”</p>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-muted-foreground">
          Nu există încă donații. Fii primul!
        </p>
      )}
    </Section>
  );
};
