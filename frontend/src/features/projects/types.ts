import type { Place } from "../explore/types";

export type ProjectStatus =
  | "fundraising"
  | "funded"
  | "in_progress"
  | "completed"
  | "cancelled";

export type FigureBasis = "confirmed" | "estimate" | "assumption";
export type CategoryStatus = "not_started" | "in_progress" | "done" | "blocked";
export type FundingSourceStatus =
  | "potential"
  | "applied"
  | "committed"
  | "received";
export type PhaseStatus = "planned" | "in_progress" | "done";

// All amounts are MDL bani (1 MDL = 100 bani)

/** What `Place.project` carries. */
export interface ProjectSummary {
  id: string;
  status: ProjectStatus;
  currency: string;
  target_amount: number;
  collected_amount: number;
  donors_count: number;
  fundraising_deadline: string;
  eur_rate: number;
  rate_date: string;
  progress_pct: number;
}

export interface ProjectFacts {
  area_built_m2: number | null;
  area_basis: FigureBasis;
  yard_m2: number | null;
  protection: string;
  ownership: string;
  cadastral_number: string;
  current_condition: string;
  elements_to_conserve: string[];
}

export interface ProjectScenario {
  key: string;
  label: string;
  description: string;
  amount: number;
  recommended: boolean;
}

export interface BudgetItem {
  name: string;
  description: string;
  quantity: number;
  unit: string;
  unit_cost: number;
  total: number;
  basis: FigureBasis;
}

export interface BudgetCategory {
  key: string;
  name: string;
  budget_amount: number;
  collected_amount: number;
  spent_amount: number;
  status: CategoryStatus;
  documents_required: string;
  items: BudgetItem[];
}

export interface BudgetAdjustment {
  key: string;
  label: string;
  percent: number | null;
  amount: number;
}

export interface FundingSource {
  name: string;
  type: string;
  planned_amount: number;
  secured_amount: number;
  status: FundingSourceStatus;
  conditions: string;
}

export interface DonationTier {
  amount: number;
  equivalent: string;
}

export interface ProjectPhase {
  order: number;
  name: string;
  start_month: number | null;
  end_month: number | null;
  budget_amount: number;
  activities: string;
  status: PhaseStatus;
}

export interface ProjectRisk {
  name: string;
  probability_pct: number;
  impact_amount: number;
  mitigation: string;
  reserve_needed: number;
}

export interface ProjectDocument {
  title: string;
  url: string;
  kind: string;
  category_key: string | null;
  published_at: string | null;
}

export interface ProjectSource {
  ref: string;
  title: string;
  url: string;
}

export interface Project {
  id: string;
  place_id: string;
  title: string;
  short_description: string;
  description: string;
  status: ProjectStatus;

  currency: string;
  target_amount: number;
  collected_amount: number;
  donors_count: number;
  progress_pct: number;
  eur_rate: number;
  rate_date: string;
  pre_construction_cash: number;
  min_commitment_pct: number;

  fundraising_starts_at: string;
  fundraising_deadline: string;

  works_planned_start: string | null;
  works_planned_end: string | null;
  works_actual_start: string | null;
  works_actual_end: string | null;
  estimated_duration_months: number | null;

  facts: ProjectFacts;
  scenarios: ProjectScenario[];
  budget_categories: BudgetCategory[];
  budget_adjustments: BudgetAdjustment[];
  funding_sources: FundingSource[];
  donation_tiers: DonationTier[];
  phases: ProjectPhase[];
  risks: ProjectRisk[];
  documents: ProjectDocument[];
  sources: ProjectSource[];
  disclaimer: string;
  report_date: string | null;

  created_at: string | null;
  updated_at: string | null;
}

export interface ProjectDetail extends Project {
  place: Place;
}

export type DonationStatus = "pending" | "succeeded" | "failed";

export interface Donation {
  id: string;
  project_id: string;
  donor_user_id: string;
  display_name: string;
  anonymous: boolean;
  message: string;
  amount: number;
  category_key: string;
  status: DonationStatus;
  created_at: string | null;
  paid_at: string | null;
}

export interface PublicDonation {
  id: string;
  display_name: string;
  message: string;
  amount: number;
  category_key: string;
  created_at: string | null;
}

export interface MyDonation {
  id: string;
  project_id: string;
  project_title: string;
  place_name: string;
  amount: number;
  category_key: string;
  category_name: string | null;
  anonymous: boolean;
  message: string;
  paid_at: string | null;
}

export interface CreateDonationRequest {
  amount: number;
  category_key: string;
  anonymous: boolean;
  message: string;
}

export interface PayDonationRequest {
  outcome: "success" | "failure";
}

export const GENERAL_CATEGORY_KEY = "general";
export const MIN_DONATION_BANI = 1_000; // 10 MDL

// Admin create/update body: the top-level fields plus any of the list fields (budget, ...)
export type ProjectUpsertBody = Record<string, unknown>;
