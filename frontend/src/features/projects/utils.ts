import type {
  CategoryStatus,
  FigureBasis,
  FundingSourceStatus,
  PhaseStatus,
  ProjectStatus,
} from "./types";

export const PROJECT_STATUS_LABEL: Record<ProjectStatus, string> = {
  fundraising: "Colectare în curs",
  funded: "Finanțat",
  in_progress: "Lucrări în desfășurare",
  completed: "Finalizat",
  cancelled: "Anulat",
};

export const PROJECT_STATUS_STYLE: Record<ProjectStatus, string> = {
  fundraising: "bg-brand/10 text-brand",
  funded: "bg-emerald-500/10 text-emerald-700",
  in_progress: "bg-sky-500/10 text-sky-700",
  completed: "bg-emerald-500/10 text-emerald-700",
  cancelled: "bg-muted text-muted-foreground",
};

export const BASIS_LABEL: Record<FigureBasis, string> = {
  confirmed: "Confirmat",
  estimate: "Estimare",
  assumption: "Ipoteză",
};

export const CATEGORY_STATUS_LABEL: Record<CategoryStatus, string> = {
  not_started: "neînceput",
  in_progress: "în lucru",
  done: "finalizat",
  blocked: "blocat",
};

export const FUNDING_SOURCE_STATUS_LABEL: Record<FundingSourceStatus, string> = {
  potential: "potențial",
  applied: "solicitat",
  committed: "angajat",
  received: "primit",
};

export const PHASE_STATUS_LABEL: Record<PhaseStatus, string> = {
  planned: "planificat",
  in_progress: "în desfășurare",
  done: "finalizat",
};

export const formatDate = (iso: string | null) =>
  iso
    ? new Intl.DateTimeFormat("ro-RO", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }).format(new Date(iso))
    : null;

/** Whole days until the deadline, or null if it has passed. */
export const daysLeft = (deadlineIso: string) => {
  const ms = new Date(deadlineIso).getTime() - Date.now();
  return ms > 0 ? Math.ceil(ms / 86_400_000) : null;
};

export const clampPct = (pct: number) => Math.max(0, Math.min(100, pct));

/** Percent of a total, safe for a zero total. */
export const pctOf = (value: number, total: number) =>
  total > 0 ? (value / total) * 100 : 0;
