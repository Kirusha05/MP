import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useAuth0 } from "@auth0/auth0-react";
import { ArrowLeft, CheckCircle2, CreditCard, XCircle } from "lucide-react";
import { toast } from "sonner";
import { Button, Card, CardContent, Input, Label, Skeleton, Textarea } from "@/components/ui";
import { formatMdl, mdlToBani } from "@/lib/money";
import { Route } from "@/routes/project_.$projectId.donate";
import { useCreateDonation } from "../../hooks/useCreateDonation";
import { useGetProject } from "../../hooks/useGetProject";
import { usePayDonation } from "../../hooks/usePayDonation";
import {
  GENERAL_CATEGORY_KEY,
  MIN_DONATION_BANI,
  type Donation,
} from "../../types";
import { daysLeft } from "../../utils";

type Step = "form" | "payment" | "success" | "failed";

export function DonatePage() {
  const { projectId } = Route.useParams();
  const { isAuthenticated, isLoading: isAuthLoading, loginWithRedirect } = useAuth0();
  const { data: project, isPending, isError } = useGetProject(projectId);

  const createDonation = useCreateDonation(projectId);
  const payDonation = usePayDonation(projectId);

  const [step, setStep] = useState<Step>("form");
  const [amountMdl, setAmountMdl] = useState("");
  const [categoryKey, setCategoryKey] = useState(GENERAL_CATEGORY_KEY);
  const [anonymous, setAnonymous] = useState(false);
  const [message, setMessage] = useState("");
  const [donation, setDonation] = useState<Donation | null>(null);

  // Donating needs an account: send logged-out visitors to login and bring them back here
  useEffect(() => {
    if (!isAuthLoading && !isAuthenticated) {
      loginWithRedirect({
        appState: { returnTo: `/project/${projectId}/donate` },
      });
    }
  }, [isAuthLoading, isAuthenticated, loginWithRedirect, projectId]);

  if (isPending || isAuthLoading || !isAuthenticated) {
    return (
      <div className="container mx-auto max-w-xl px-4 py-10">
        <Skeleton className="h-96 w-full" />
      </div>
    );
  }

  if (isError || !project) {
    return (
      <div className="container mx-auto max-w-xl px-4 py-20 text-center">
        <p className="font-semibold">Nu am putut încărca proiectul.</p>
      </div>
    );
  }

  const backLink = (
    <Link
      to="/project/$projectId"
      params={{ projectId }}
      className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-brand"
    >
      <ArrowLeft size={16} />
      Înapoi la proiect
    </Link>
  );

  const isOpen = project.status === "fundraising" && daysLeft(project.fundraising_deadline) !== null;
  const amountBani = mdlToBani(Number(amountMdl.replace(",", ".")) || 0);
  const amountError =
    amountMdl !== "" && amountBani < MIN_DONATION_BANI
      ? `Suma minimă este ${formatMdl(MIN_DONATION_BANI)}.`
      : null;

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (amountBani < MIN_DONATION_BANI) return;

    createDonation.mutate(
      { amount: amountBani, category_key: categoryKey, anonymous, message },
      {
        onSuccess: (created) => {
          setDonation(created);
          setStep("payment");
        },
        onError: (error) => toast.error(error.message),
      },
    );
  };

  const handlePay = (outcome: "success" | "failure") => {
    if (!donation) return;
    payDonation.mutate(
      { donationId: donation.id, body: { outcome } },
      {
        onSuccess: () => setStep(outcome === "success" ? "success" : "failed"),
        onError: (error) => toast.error(error.message),
      },
    );
  };

  const categoryName =
    project.budget_categories.find((c) => c.key === categoryKey)?.name ?? "Fond general";

  return (
    <div className="container mx-auto max-w-xl px-4 py-8">
      {backLink}

      <Card>
        <CardContent className="space-y-5 px-6 py-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-brand">
              Contribuie la
            </p>
            <h1 className="text-xl font-bold">{project.title}</h1>
          </div>

          {!isOpen && step === "form" && (
            <p className="rounded-lg bg-muted px-4 py-3 text-sm">
              Acest proiect nu mai acceptă donații.
            </p>
          )}

          {isOpen && step === "form" && (
            <form onSubmit={handleCreate} className="space-y-5">
              {project.donation_tiers.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {project.donation_tiers.map((tier) => (
                    <Button
                      key={tier.amount}
                      type="button"
                      variant={mdlToBani(Number(amountMdl)) === tier.amount ? "default" : "outline"}
                      className={mdlToBani(Number(amountMdl)) === tier.amount ? "bg-brand hover:bg-brand-hover" : ""}
                      onClick={() => setAmountMdl(String(tier.amount / 100))}
                    >
                      {formatMdl(tier.amount)}
                    </Button>
                  ))}
                </div>
              )}

              <div className="space-y-1.5">
                <Label htmlFor="amount">Suma (MDL)</Label>
                <Input
                  id="amount"
                  inputMode="decimal"
                  placeholder="ex. 250"
                  value={amountMdl}
                  onChange={(e) => setAmountMdl(e.target.value)}
                  aria-invalid={!!amountError}
                />
                {amountError && (
                  <p className="text-xs text-destructive">{amountError}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="category">Unde să meargă contribuția?</Label>
                <select
                  id="category"
                  value={categoryKey}
                  onChange={(e) => setCategoryKey(e.target.value)}
                  className="h-9 w-full rounded-md border bg-transparent px-3 text-sm"
                >
                  <option value={GENERAL_CATEGORY_KEY}>Fond general</option>
                  {project.budget_categories
                    .filter((c) => c.key !== "L")
                    .map((c) => (
                      <option key={c.key} value={c.key}>
                        {c.name}
                      </option>
                    ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="message">Mesaj (opțional)</Label>
                <Textarea
                  id="message"
                  maxLength={300}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={anonymous}
                  onChange={(e) => setAnonymous(e.target.checked)}
                />
                Donează anonim (numele tău nu apare în lista donatorilor)
              </label>

              <Button
                type="submit"
                size="lg"
                className="w-full bg-brand hover:bg-brand-hover"
                disabled={amountBani < MIN_DONATION_BANI || createDonation.isPending}
              >
                {createDonation.isPending ? "Se pregătește..." : "Continuă spre plată"}
              </Button>
              <p className="text-center text-xs text-muted-foreground">
                Donațiile sunt finale și nu se rambursează.
              </p>
            </form>
          )}

          {step === "payment" && donation && (
            <div className="space-y-4">
              <div className="rounded-lg bg-muted px-4 py-3 text-sm">
                <p className="text-2xl font-bold text-brand">{formatMdl(donation.amount)}</p>
                <p className="text-muted-foreground">Destinație: {categoryName}</p>
              </div>
              <p className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-900">
                Aceasta este o pagină de plată demonstrativă. Nu se procesează bani
                reali.
              </p>
              <Button
                size="lg"
                className="w-full bg-brand hover:bg-brand-hover"
                disabled={payDonation.isPending}
                onClick={() => handlePay("success")}
              >
                <CreditCard />
                {payDonation.isPending ? "Se procesează..." : "Plătește (simulat)"}
              </Button>
              <Button
                variant="outline"
                className="w-full"
                disabled={payDonation.isPending}
                onClick={() => handlePay("failure")}
              >
                Simulează o plată eșuată
              </Button>
            </div>
          )}

          {step === "success" && donation && (
            <div className="space-y-3 py-4 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
              <p className="text-lg font-bold">Mulțumim pentru contribuție!</p>
              <p className="text-sm text-muted-foreground">
                {formatMdl(donation.amount)} au fost adăugați proiectului.
              </p>
              <Button asChild className="bg-brand hover:bg-brand-hover">
                <Link to="/project/$projectId" params={{ projectId }}>
                  Vezi proiectul
                </Link>
              </Button>
            </div>
          )}

          {step === "failed" && (
            <div className="space-y-3 py-4 text-center">
              <XCircle className="mx-auto h-12 w-12 text-destructive" />
              <p className="text-lg font-bold">Plata nu a reușit</p>
              <p className="text-sm text-muted-foreground">Nu ai fost taxat. Poți încerca din nou.</p>
              <Button
                variant="outline"
                onClick={() => {
                  setDonation(null);
                  setStep("form");
                }}
              >
                Încearcă din nou
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
