from datetime import datetime
from enum import Enum
from typing import Literal

from pydantic import BaseModel, Field, computed_field, create_model, model_validator

# All money amounts are integers in MDL minor units (bani). 1 MDL = 100 bani.

GENERAL_CATEGORY_KEY = "general"
MIN_DONATION_AMOUNT = 1_000  # 10 MDL


def _progress_pct(collected: int, target: int) -> float:
    if target <= 0:
        return 0.0
    return round(collected / target * 100, 2)


class ProjectStatus(str, Enum):
    FUNDRAISING = "fundraising"
    FUNDED = "funded"
    IN_PROGRESS = "in_progress"
    COMPLETED = "completed"
    CANCELLED = "cancelled"


class FigureBasis(str, Enum):
    CONFIRMED = "confirmed"
    ESTIMATE = "estimate"
    ASSUMPTION = "assumption"


class FundingSourceStatus(str, Enum):
    POTENTIAL = "potential"
    APPLIED = "applied"
    COMMITTED = "committed"
    RECEIVED = "received"


class CategoryStatus(str, Enum):
    NOT_STARTED = "not_started"
    IN_PROGRESS = "in_progress"
    DONE = "done"
    BLOCKED = "blocked"


class PhaseStatus(str, Enum):
    PLANNED = "planned"
    IN_PROGRESS = "in_progress"
    DONE = "done"


class ProjectFacts(BaseModel):
    area_built_m2: float | None = None
    area_basis: FigureBasis = FigureBasis.ESTIMATE
    yard_m2: float | None = None
    protection: str = ""
    ownership: str = ""
    cadastral_number: str = ""
    current_condition: str = ""
    elements_to_conserve: list[str] = []


class ProjectScenario(BaseModel):
    key: str
    label: str
    description: str = ""
    amount: int = Field(ge=0)
    recommended: bool = False


class BudgetItem(BaseModel):
    name: str
    description: str = ""
    quantity: float = 1
    unit: str = ""
    unit_cost: int = Field(default=0, ge=0)
    total: int = Field(ge=0)
    basis: FigureBasis = FigureBasis.ASSUMPTION


class BudgetCategory(BaseModel):
    key: str
    name: str
    budget_amount: int = Field(ge=0)  # approved budget incl. overhead, reserve and VAT
    collected_amount: int = Field(default=0, ge=0)
    spent_amount: int = Field(default=0, ge=0)
    status: CategoryStatus = CategoryStatus.NOT_STARTED
    documents_required: str = ""
    items: list[BudgetItem] = []


class BudgetAdjustment(BaseModel):
    key: str
    label: str
    percent: float | None = None
    amount: int = Field(ge=0)


class FundingSource(BaseModel):
    name: str
    type: str = ""
    planned_amount: int = Field(ge=0)
    secured_amount: int = Field(default=0, ge=0)
    status: FundingSourceStatus = FundingSourceStatus.POTENTIAL
    conditions: str = ""


class DonationTier(BaseModel):
    amount: int = Field(ge=MIN_DONATION_AMOUNT)
    equivalent: str = ""


class ProjectPhase(BaseModel):
    order: int
    name: str
    start_month: int | None = None  # counted from works_*_start
    end_month: int | None = None
    budget_amount: int = Field(default=0, ge=0)
    activities: str = ""
    status: PhaseStatus = PhaseStatus.PLANNED


class ProjectRisk(BaseModel):
    name: str
    probability_pct: float = Field(ge=0, le=100)
    impact_amount: int = Field(ge=0)
    mitigation: str = ""
    reserve_needed: int = Field(default=0, ge=0)


class ProjectDocument(BaseModel):
    title: str
    url: str
    kind: Literal["invoice", "contract", "report", "photo", "permit", "other"] = "other"
    category_key: str | None = None
    published_at: datetime | None = None


class ProjectSource(BaseModel):
    ref: str
    title: str
    url: str = ""


class ProjectBase(BaseModel):
    """Fields an admin can set. Shared by the entity, create and update models."""

    title: str
    short_description: str = ""
    description: str = ""
    status: ProjectStatus = ProjectStatus.FUNDRAISING

    # money
    currency: Literal["MDL"] = "MDL"
    target_amount: int = Field(gt=0)
    eur_rate: float = Field(gt=0)  # MDL per 1 EUR, display-only
    rate_date: str  # ISO date (YYYY-MM-DD) the rate was recorded
    pre_construction_cash: int = Field(default=0, ge=0)
    min_commitment_pct: float = Field(default=50, ge=0, le=100)

    # fundraising campaign dates
    fundraising_starts_at: datetime
    fundraising_deadline: datetime

    # restoration works dates (independent of the campaign)
    works_planned_start: datetime | None = None
    works_planned_end: datetime | None = None
    works_actual_start: datetime | None = None
    works_actual_end: datetime | None = None
    estimated_duration_months: int | None = None

    facts: ProjectFacts = ProjectFacts()
    scenarios: list[ProjectScenario] = []
    budget_categories: list[BudgetCategory] = []
    budget_adjustments: list[BudgetAdjustment] = []
    funding_sources: list[FundingSource] = []
    donation_tiers: list[DonationTier] = []
    phases: list[ProjectPhase] = []
    risks: list[ProjectRisk] = []
    documents: list[ProjectDocument] = []
    sources: list[ProjectSource] = []
    disclaimer: str = ""
    report_date: str | None = None

    @model_validator(mode="after")
    def _check_dates(self):
        if self.fundraising_deadline <= self.fundraising_starts_at:
            raise ValueError("fundraising_deadline must be after fundraising_starts_at")
        if (
            self.works_planned_start
            and self.works_planned_end
            and self.works_planned_end <= self.works_planned_start
        ):
            raise ValueError("works_planned_end must be after works_planned_start")
        # With both dates known, the duration is derived instead of entered by hand
        if self.works_planned_start and self.works_planned_end:
            days = (self.works_planned_end - self.works_planned_start).days
            self.estimated_duration_months = max(1, round(days / 30.4375))
        return self


class Project(ProjectBase):
    id: str
    place_id: str

    # Changed only by the donations flow, never through the admin API
    collected_amount: int = 0
    donors_count: int = 0

    created_at: datetime | None = None
    updated_at: datetime | None = None

    @computed_field
    @property
    def progress_pct(self) -> float:
        return _progress_pct(self.collected_amount, self.target_amount)


class ProjectSummary(BaseModel):
    """What `Place.project` carries: enough for the sidebar, without the financial plan."""

    id: str
    status: ProjectStatus
    currency: str = "MDL"
    target_amount: int
    collected_amount: int = 0
    donors_count: int = 0
    fundraising_deadline: datetime
    eur_rate: float
    rate_date: str

    @computed_field
    @property
    def progress_pct(self) -> float:
        return _progress_pct(self.collected_amount, self.target_amount)


class CreateProjectRequest(ProjectBase):
    place_id: str


def _all_optional(model: type[BaseModel], name: str) -> type[BaseModel]:
    return create_model(
        name,
        **{field: (info.annotation | None, None) for field, info in model.model_fields.items()},
    )


# Every ProjectBase field, all optional. Constraints are re-checked on the merged
# document in the use case.
UpdateProjectRequest = _all_optional(ProjectBase, "UpdateProjectRequest")


class DonationStatus(str, Enum):
    PENDING = "pending"
    SUCCEEDED = "succeeded"
    FAILED = "failed"


class Donation(BaseModel):
    id: str
    project_id: str
    donor_user_id: str
    display_name: str
    anonymous: bool = False
    message: str = ""
    amount: int
    category_key: str = GENERAL_CATEGORY_KEY
    status: DonationStatus
    created_at: datetime | None = None
    paid_at: datetime | None = None


class PublicDonation(BaseModel):
    """A donation as shown on the public donors list (anonymous names hidden)."""

    id: str
    display_name: str
    message: str = ""
    amount: int
    category_key: str = GENERAL_CATEGORY_KEY
    created_at: datetime | None = None


class MyDonation(BaseModel):
    """A donation in the donor's own history, with enough project context to link to it."""

    id: str
    project_id: str
    project_title: str
    place_name: str
    amount: int
    category_key: str = GENERAL_CATEGORY_KEY
    category_name: str | None = None  # None for the general fund
    anonymous: bool = False
    message: str = ""
    paid_at: datetime | None = None


class CreateDonationRequest(BaseModel):
    amount: int = Field(ge=MIN_DONATION_AMOUNT, le=100_000_000_00)
    category_key: str = GENERAL_CATEGORY_KEY
    anonymous: bool = False
    message: str = Field(default="", max_length=300)


class PayDonationRequest(BaseModel):
    # Stands in for the payment provider's answer in this demo
    outcome: Literal["success", "failure"] = "success"
