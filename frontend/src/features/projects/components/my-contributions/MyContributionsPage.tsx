import { useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { useAuth0 } from "@auth0/auth0-react";
import { AlertCircle, ChevronRight, HandCoins, MapPin } from "lucide-react";
import { Skeleton } from "@/components/ui";
import { formatMdl } from "@/lib/money";
import { useGetMyDonations } from "../../hooks/useGetMyDonations";
import { formatDate } from "../../utils";

export function MyContributionsPage() {
  const { isAuthenticated, isLoading: isAuthLoading, loginWithRedirect } = useAuth0();
  const { data: donations, isPending, isError, error } = useGetMyDonations();

  // This page is per-user: send logged-out visitors to login and bring them back
  useEffect(() => {
    if (!isAuthLoading && !isAuthenticated) {
      loginWithRedirect({ appState: { returnTo: "/my-contributions" } });
    }
  }, [isAuthLoading, isAuthenticated, loginWithRedirect]);

  const total = donations?.reduce((sum, donation) => sum + donation.amount, 0) ?? 0;
  const projectsCount = new Set(donations?.map((d) => d.project_id)).size;

  return (
    <div className="container mx-auto max-w-3xl px-4 py-10">
      <p className="text-xs font-semibold uppercase tracking-wide text-brand">
        Contul meu
      </p>
      <h1 className="mt-1 text-3xl font-bold">Contribuțiile mele</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Toate donațiile tale pentru proiectele de restaurare.
      </p>

      {(isPending || isAuthLoading || !isAuthenticated) && (
        <div className="mt-8 space-y-3">
          <Skeleton className="h-20 w-full" />
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-24 w-full" />
        </div>
      )}

      {isError && (
        <div className="mt-10 flex flex-col items-center gap-2 text-center">
          <AlertCircle className="h-8 w-8 text-destructive" />
          <p className="font-semibold">Nu am putut încărca contribuțiile.</p>
          <p className="text-sm text-muted-foreground">{error.message}</p>
        </div>
      )}

      {donations && donations.length === 0 && (
        <div className="mt-10 flex flex-col items-center rounded-2xl border border-dashed py-14 text-center">
          <div className="mb-3 rounded-full bg-muted p-3">
            <HandCoins className="h-6 w-6 text-muted-foreground" />
          </div>
          <p className="font-medium">Nu ai făcut încă nicio contribuție.</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Alege o clădire de pe hartă și susține restaurarea ei.
          </p>
          <Link
            to="/explore"
            className="mt-4 text-sm font-semibold text-brand hover:underline"
          >
            Explorează harta
          </Link>
        </div>
      )}

      {donations && donations.length > 0 && (
        <>
          <div className="mt-8 grid grid-cols-3 gap-3">
            <Stat label="Total donat" value={formatMdl(total)} highlight />
            <Stat label="Contribuții" value={String(donations.length)} />
            <Stat label="Proiecte susținute" value={String(projectsCount)} />
          </div>

          <ul className="mt-6 space-y-3">
            {donations.map((donation) => (
              <li key={donation.id}>
                <Link
                  to="/project/$projectId"
                  params={{ projectId: donation.project_id }}
                  className="group flex items-center gap-4 rounded-2xl border bg-background p-4 transition-colors hover:border-brand hover:bg-brand/5"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand">
                    <HandCoins size={22} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold group-hover:text-brand">
                      {donation.project_title}
                    </p>
                    <p className="mt-0.5 flex items-center gap-1 truncate text-xs text-muted-foreground">
                      <MapPin size={12} />
                      {donation.place_name}
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
                      <span className="rounded-full bg-brand/10 px-2.5 py-0.5 font-medium text-brand">
                        {donation.category_name ?? "Fond general"}
                      </span>
                      {donation.anonymous && (
                        <span className="rounded-full bg-muted px-2.5 py-0.5 text-muted-foreground">
                          Anonim
                        </span>
                      )}
                      <span className="text-muted-foreground">
                        {formatDate(donation.paid_at)}
                      </span>
                    </div>
                    {donation.message && (
                      <p className="mt-2 line-clamp-2 text-xs italic text-muted-foreground">
                        „{donation.message}”
                      </p>
                    )}
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <span className="text-lg font-bold text-brand">
                      {formatMdl(donation.amount)}
                    </span>
                    <ChevronRight
                      size={18}
                      className="text-muted-foreground transition-transform group-hover:translate-x-0.5"
                    />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

const Stat = ({
  label,
  value,
  highlight = false,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) => (
  <div
    className={`rounded-2xl border p-4 ${highlight ? "border-brand/30 bg-brand/5" : ""}`}
  >
    <p className="text-xs text-muted-foreground">{label}</p>
    <p className={`mt-1 text-xl font-bold ${highlight ? "text-brand" : ""}`}>
      {value}
    </p>
  </div>
);
