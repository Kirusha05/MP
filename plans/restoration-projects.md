# Restoration projects: implementation plan

A **restoration project** is a funding campaign attached to one place. It has a target
sum, a collected sum, a currency, a deadline and a full financial plan. The source
material is `documents/Raport_financiar_Conacul_Nazarov.docx` (Conacul Nazarov, budget
2.964.657 EUR / 59.787.943 MDL).

What the user sees:
1. **Explore page, right sidebar** (`PlaceDetails`): target / collected / progress bar and
   an **"Afla mai multe"** button, only when the place has a project.
2. **`/project/{project_id}` page**: place details at the top, full project and financial
   details below, and a **floating card on the right** with "X strâns din Y", the progress
   bar and a **"Contribuie"** button (does nothing for now; later it opens the payment page).

## What the report contains (and what we show)

| Report section | Show it? | Where it lands in the model |
|---|---|---|
| 1. Property data (area, protection status, ownership, cadastral no., current condition, what to conserve) | Yes, summary | `facts` on the project (plus existing place fields) |
| 2. Total budget, 3 scenarios (minimal / complete / complete + revitalization) | Yes | `scenarios[]`; `target_amount` = the chosen scenario |
| 3. Detailed estimate (categories A-L with line items: quantity, unit cost, total, % of budget) | Yes, as expandable table | `budget_categories[]` with `items[]` |
| 4. Recommended materials | Maybe (nice for transparency) | `materials[]` (optional, phase 3) |
| 5. Suppliers and companies | **Careful**: all "potential", none confirmed | Skip in v1, or `partners[]` with a `status` |
| 6-7. Funding sources and structure (owner 33,7%, FNC 15%, grants, sponsors, crowdfunding...) | Yes, as a chart | `funding_sources[]` (planned vs secured) |
| 8. Crowdfunding donation equivalents (50 MDL = 0,01 m² of facade...) | Yes, great for the contribute card | `donation_tiers[]` |
| 9. Timeline (12 phases over 24 months with budget) | Yes | `phases[]` |
| 10. Quarterly cash flow | Optional chart | `cashflow[]` (phase 3) |
| 11. Transparency table (budget / raised / spent / remaining per category, documents, status) | **Yes, this is the core of the page** | `budget_categories[]` gets `spent_amount` and `status`; `documents[]` |
| 12. Cost per m² | Small stat | derived: `facts.area_m2` and budget |
| 13. Risks (probability, impact, mitigation) | Yes, collapsible | `risks[]` |
| 14. Post-restoration sustainability | Optional | `sustainability` (phase 3) |
| 15. Conclusion | Derived | no storage |
| Sources [S1..S21] | Yes, footnotes list | `sources[]` |

The report uses the labels **[CONFIRMAT] / [ESTIMARE] / [IPOTEZĂ]** on every figure and a
disclaimer (accuracy ±25-30%, no technical survey yet, private owner). Keep that: it is
exactly the honesty a donation platform needs. See "Things you may have missed".

## Confirmed decisions (demo project)

Muralis is a demo, so real-world business concerns (legal beneficiary, tax deduction,
refund policy, real payment provider) are **out of scope** and can be added later.

- **One project per place.** Enforce with a unique index on `projects.place_id`. No
  project history.
- **MDL only.** `currency` is always `"MDL"` (keep the field, it's cheap and keeps the
  model honest). EUR is **approximate and display-only**: the project stores `eur_rate`
  (MDL per EUR) and `rate_date`; the frontend shows "≈ 2.964.657 EUR (curs BNM
  24.09.2026)" next to MDL amounts. Never store EUR amounts, never fetch a live rate.
- **Donations collected in-app.** The backend owns a `donations` collection and updates
  `collected_amount` / `donors_count`. For the demo the payment step is **simulated**
  (a fake payment page that always succeeds, optionally with a "fail" button to test the
  error path), behind a small `PaymentProvider` interface so a real one can be plugged in.
- **Login required to donate.** Everything is publicly readable, but clicking "Contribuie"
  while logged out **redirects to Auth0 login** (`loginWithRedirect` with
  `appState.returnTo` = the donate page, so the user lands back on it). The donate
  endpoint requires a valid token; no anonymous donations from logged-out visitors
  (a logged-in donor can still tick "donează anonim" to hide the name on the donors list).
- **No refunds.** Donations are final, including after the deadline. Say it on the donate
  page. No refund fields or flows in the model.
- **Everything public.** No `visibility` / draft state. Remove the draft handling from the
  `$lookup` and the routes; every project is visible to everyone.
- **Donation category = optional "where should it go".** The donor may pick one budget
  category of the project (e.g. "Fațadă", "Acoperiș", "Tâmplărie", or "Fond general", the
  default). It's stored as `category_key` on the donation and, on success, also
  `$inc`-ed into that category's `collected_amount` (this is what fills the "Strâns" column
  in the transparency table). The category list comes from `budget_categories`.

## Decisions

| Topic | Decision | Why |
|---|---|---|
| Collection | New `projects` collection, separate from `places` | A place can exist without a project; project data changes often (donations) and is large |
| Relationship | `project.place_id` references a place. **Exactly one project per place** (unique index) | Matches "place has a `project` field" |
| Join | `PlacesRepository` joins `projects` on read and fills `Place.project` with a **summary**, not the full document | Place list is fetched unfiltered for the map; sending the whole financial plan with every place would be heavy |
| Money | Integer amounts in **minor units** (bani / euro cents) plus a `currency` code | No float rounding errors. Never store money as `float` |
| Collected sum | Stored on the project as a **cached total**, `$inc`-ed when a donation succeeds | Fast reads. The truth is the `donations` collection |
| Currency | **MDL only**; `eur_rate` + `rate_date` stored on the project and used by the frontend for an approximate EUR display | The report is in both; the rate (20,1669 on 24.09.2026) moves, so keep the date |
| Frontend route | `/project/$projectId` (singular, as requested) | There is currently a leftover `/projects/$projectId` from the ticketing template, see below |

### Existing code to clean up first

`frontend/src/features/projects/` and the routes `projects.tsx`, `projects_.create.tsx`,
`projects_.$projectId.tsx` are leftovers of an **events/tickets template** (`Event`,
`EventTier`, `EventSeat`, seats grid, "tiered" / "seated"). The backend `models/event.py`
is fully commented out, and `/projects/{id}` has no backend. Recommendation:
- Delete (or move to an `_old` branch) the ticketing code in `features/projects`, and
  reuse the folder name for the real restoration projects.
- Replace `routes/projects_.$projectId.tsx` with `routes/project.$projectId.tsx`
  (route path `/project/$projectId`). TanStack Router regenerates `routeTree.gen.ts`.
- Decide whether a `/projects` listing page is wanted (all campaigns, filter by status).

## Data model

### Collection `projects`

```jsonc
{
  "_id": "ObjectId",
  "place_id": "ObjectId",                  // unique index among non-archived projects
  "title": "Restaurarea și valorificarea Conacului Urban Nazarov",
  "slug": "conacul-nazarov",               // optional, nicer URLs later
  "short_description": "...",
  "description": "...",                    // rich text / markdown

  "status": "fundraising | funded | in_progress | completed | cancelled",

  // money (minor units)
  "currency": "MDL",
  "target_amount": 5978794300,             // 59.787.943 MDL
  "collected_amount": 0,
  "eur_rate": 20.1669,                     // MDL per EUR, for showing EUR
  "rate_date": "2026-09-24",
  "donors_count": 0,

  // Fundraising campaign dates (when money can be donated)
  "fundraising_starts_at": "2026-10-01T00:00:00Z",
  "fundraising_deadline": "2027-09-30T23:59:59Z",   // the "deadline" shown on the card

  // Restoration works dates (when the building work happens). Independent of the above:
  // works start only after the report's gate (>= 50% firm commitments, ~14,5% cash)
  "works_planned_start": "2027-10-01",     // nullable until the gate is met
  "works_planned_end": "2029-09-30",       // planned start + duration
  "works_actual_start": null,              // filled when works really begin
  "works_actual_end": null,                // filled on acceptance (recepția lucrărilor)
  "estimated_duration_months": 24,         // report: 24 months (18-30)
  "pre_construction_cash": 866168000,      // cash needed before works start (14,5%)
  "min_commitment_pct": 50,                // firm commitments needed before consolidation

  "facts": {                               // section 1 of the report
    "area_built_m2": 820, "area_basis": "estimate",
    "yard_m2": 380,
    "protection": "Monument nr. 247, Registrul monumentelor RM",
    "ownership": "private",
    "cadastral_number": "0100419.047.01",
    "current_condition": "degradare avansată",
    "elements_to_conserve": ["cochilii", "serliana", "cornișe", "..."]
  },

  "scenarios": [                           // section 2
    { "key": "minimal",  "label": "Restaurare minimă", "amount": 1178198200, "description": "...", "recommended": false },
    { "key": "complete", "label": "Restaurare completă", "amount": 5978794300, "recommended": true },
    { "key": "revitalization", "label": "Restaurare + revitalizare", "amount": 7101400800, "recommended": false }
  ],

  "budget_categories": [                   // sections 3 and 11
    {
      "key": "C", "name": "Structura clădirii",
      "budget_amount": 752311700,          // with overhead, reserve and VAT (as in section 11)
      "collected_amount": 0,
      "spent_amount": 0,
      "status": "not_started | in_progress | done | blocked",
      "documents_required": "facturi, contracte, procese-verbale",
      "items": [
        { "name": "Consolidarea fundației", "description": "Subzidiri locale / injecții",
          "quantity": 80, "unit": "m", "unit_cost": 65000, "total": 5200000,
          "basis": "assumption" }          // confirmed | estimate | assumption
      ]
    }
  ],
  "budget_adjustments": [                  // bottom of section 3
    { "key": "overhead", "label": "Regie și profit antreprenor", "percent": 17, "amount": 23414400 },
    { "key": "reserve",  "label": "Rezervă", "percent": 18, "amount": 37686300 },
    { "key": "vat",      "label": "TVA", "percent": 20, "amount": 49411000 }
  ],

  "funding_sources": [                     // sections 6 and 7
    { "name": "Fondul Național al Culturii", "type": "public",
      "planned_amount": 44469900, "secured_amount": 0,
      "status": "potential | applied | committed | received",
      "conditions": "..." }
  ],
  "donation_tiers": [                      // section 8
    { "amount": 5000, "label": "50 MDL", "equivalent": "≈ 0,01 m² de fațadă restaurată" }
  ],
  "phases": [                              // section 9
    { "order": 5, "name": "Consolidare", "start_month": 10, "end_month": 15,
      "budget_amount": 1089592000, "activities": "Fundație, pereți, planșee...",
      "status": "planned | in_progress | done" }
  ],
  "risks": [                               // section 13
    { "name": "Degradări structurale", "probability_pct": 60, "impact_amount": 18000000,
      "mitigation": "...", "reserve_needed": 10800000 }
  ],
  "documents": [                           // transparency
    { "title": "Expertiză tehnică", "url": "...", "kind": "invoice|contract|report|photo|permit",
      "category_key": "A", "published_at": "..." }
  ],
  "sources": [ { "ref": "S6", "title": "BNM curs oficial", "url": "..." } ],
  "disclaimer": "Estimări preliminare ±25-30%...",
  "report_date": "2026-09-30",

  "created_at": "...", "updated_at": "..."
}
```

Notes:
- **Two separate timelines.** `fundraising_*` is when donations are accepted. `works_*`
  is when the restoration happens (planned vs actual). Phases carry relative months
  (`start_month`, `end_month`, counted from `works_*_start`); the UI can turn them into
  real dates once `works_planned_start` is set. The Nazarov report only gives the 24-month
  duration, no calendar dates, so seed `works_*` as `null` and show "Data de start: după
  atingerea pragului de finanțare".
- The funding card shows the **fundraising deadline** and days left. The works dates go in
  the "Calendar" section of the page. Never label both "deadline".
- Validate `fundraising_deadline > fundraising_starts_at` and
  `works_planned_end > works_planned_start`. Works may start before the deadline if the
  gate is met early, so don't force `works_planned_start > fundraising_deadline`.
- `PlaceSummary` / `ProjectSummary` exposes only `fundraising_deadline`.
- `scenarios` and `target_amount`: when an admin picks a scenario, copy its amount into
  `target_amount`. Validate `target_amount > 0`.
- `collected_amount` is **not** in the create/update request models. Only the payments
  module (or an admin "record offline donation" endpoint) changes it.
- Keep sub-lists as embedded arrays for now. The whole document is ~60 line items, tiny
  next to Mongo's 16 MB limit.

### Pydantic models: `backend/models/project.py`

- `ProjectStatus` (str Enum), `FundingSourceStatus`, `BudgetItemBasis`.
- Embedded: `ProjectFacts`, `ProjectScenario`, `BudgetItem`, `BudgetCategory`,
  `BudgetAdjustment`, `FundingSource`, `DonationTier`, `ProjectPhase`, `ProjectRisk`,
  `ProjectDocument`, `ProjectSource`.
- `Project`: the full entity (all of the above, with `id: str`).
- `ProjectSummary`: **what goes into `Place.project`**:
  `id`, `status`, `currency`, `target_amount`, `collected_amount`, `donors_count`,
  `fundraising_deadline`, `progress_pct` (computed, 0-100 and may exceed 100 if overfunded).
- `CreateProjectRequest` / `UpdateProjectRequest` (all optional) with validation:
  `fundraising_deadline` after `fundraising_starts_at`, `works_planned_end` after `works_planned_start`, amounts `>= 0`, `target_amount > 0`, category budgets
  sum to the target (warn only, or enforce within a tolerance).
- Add to `models/place.py`: `project: ProjectSummary | None = None` on `Place`.
  Import order in `models/__init__.py` matters (`project` before `place`).

## Backend

Follow the layering `models/` → `repositories/` → `usecases/` → `routes/`.

### 1. Repository: `backend/repositories/projects.py`
`create`, `get_by_id`, `get_by_place_id`, `list`, `update`, `delete`, mapping helpers.
Indexes (created at startup): `place_id` (unique) and `status`.

### 2. Join in `PlacesRepository` (the "populate project" requirement)
Two options:

- **A. `$lookup` in an aggregation pipeline** (recommended):
  ```python
  pipeline = [
      {"$match": query},
      {"$lookup": {
          "from": "projects",
          "localField": "_id", "foreignField": "place_id",   # both ObjectId
          "pipeline": [{"$project": {"status": 1, "currency": 1, "target_amount": 1,
                                     "collected_amount": 1, "donors_count": 1, "fundraising_deadline": 1}}],
          "as": "project"}},
      {"$set": {"project": {"$first": "$project"}}},        # array → object or null
  ]
  ```
  One round trip, and only the summary fields are pulled. `list` and `get_by_id` both use
  it. Mind: `project.place_id` must be stored as `ObjectId` (same type as `places._id`),
  otherwise the lookup silently matches nothing.
- **B. Second query**: fetch all projects whose `place_id` is in the page's IDs and merge
  in Python. Easier to read and test, an extra query.

Either way, `_map_db_model_to_entity` builds `ProjectSummary` when `doc.get("project")`
exists, and computes `progress_pct`. Projects are always public, so there's no draft filtering.

Also: add a `has_project` / `fundraising_only` filter to `PlaceFilters` later (see ideas).

### 3. Use case and routes
`backend/usecases/projects.py` (admin check like `PlacesUseCase`) and
`backend/routes/projects.py`:

| Method | Path | Auth | Notes |
|---|---|---|---|
| GET | `/projects` | public | list summaries, filter by `status` |
| GET | `/projects/{id}` | public | full document, joined with the place (see below) |
| GET | `/places/{place_id}/project` | public | optional convenience |
| POST | `/projects` | admin | create; 409 if the place already has a project |
| PATCH | `/projects/{id}` | admin | never accepts `collected_amount` |
| DELETE | `/projects/{id}` | admin | 204; prefer `status = cancelled` over hard delete once donations exist |

`GET /projects/{id}` returns `{ ...project, place: Place }` (a `ProjectDetail` model), so
the page makes **one** request. Register in `main.py` with `include_router`.

Cascades to remember:
- **Place deleted** while it has a project: block with `409` if the project has donations
  or is public, otherwise delete the project too.
- `DeletePlaceDialog` should say "this place has an active restoration project".

### 4. In-app donations (new, confirmed)
Collection `donations`: `project_id`, `amount` (MDL minor units), `donor_user_id`,
`display_name`, `anonymous: bool`, `message`, `category_key` (default `"general"`), `status`
(`pending | succeeded | failed`), `payment_ref` (unique), `created_at`.
- `POST /projects/{id}/donations` (**auth required**, 401 otherwise) creates a `pending` donation and returns a
  checkout reference. The **payment page** (`/project/$projectId/donate`) is the simulated
  provider: pick amount (preset tiers or custom, min e.g. 10 MDL), confirm, success screen.
- On success, one atomic step: mark the donation `succeeded` and
  `projects.$inc {collected_amount: amount, donors_count: 1}`. Make it idempotent on
  `payment_ref`. Reject donations when the project isn't `fundraising` or the deadline
  passed (409).
- `GET /projects/{id}/donations` (public, latest N, anonymous names hidden) for a donors list.
- "Contribuie" on the project page then just navigates to the donate page. Invalidate
  `["projects", id]` and `["places"]` after success.

### 5. Seeding the Nazarov project
Add a script `backend/scripts/seed_nazarov_project.py` that builds the document from the
report (categories A-L, 7 funding sources, 12 phases, 14 risks, 21 sources). Typing it by
hand through the API is impractical. The numbers are already in the docx; extract once
into a JSON file (`backend/scripts/data/nazarov.json`) and load that.
Check these when transcribing (they come straight from the report and are easy to get
wrong): section 3 says the reserve is 376.863 EUR while sections 9 and 15 say 452.236 EUR
(the second includes VAT). Section 11's category budgets include overhead, reserve
and VAT, so they sum to the 59,8 mil. MDL total; section 3's line items do not.
Decide which "budget" the UI shows per category and label it.

### 6. Tests
- `ProjectSummary.progress_pct` (0, partial, exactly 100, over 100, target 0 guarded).
- Join: place with project / without.
- Create: 409 on a second active project for the same place; 403 for non-admin;
  `collected_amount` ignored if sent.
- Place `place_id` type consistency (ObjectId) in the `$lookup`.

## Frontend

### 1. Types, API and hooks
- `features/explore/types.ts`: add `project?: ProjectSummary | null` to `Place`.
- `features/projects/` (replacing the ticketing code): `types.ts` (`Project`,
  `ProjectSummary`, `ProjectDetail`...), `api/get-project.ts`, `hooks/useGetProject.ts`
  (`queryKey ["projects", id]`), later create/update hooks for the admin form.
- Money helpers in `lib/` (`formatMoney(minorUnits, currency)` using `Intl.NumberFormat`
  with `ro-RO`; `formatCompact` for "59,8 mil. MDL"; `progressPct`). One place for all
  formatting so the sidebar and the page can't disagree.

### 2. Right sidebar: `PlaceDetails.tsx`
When `place.project` exists, add a compact **funding block** under the status chips or
under the image:
- "X strâns din Y MDL", a progress bar (`<Progress>` from shadcn, add it to
  `components/ui`), percentage, donors count, days left to the deadline.
- Status chip (`fundraising`, `funded`, ...).
- **"Afla mai multe"** button: `<Link to="/project/$projectId" params={{ projectId: place.project.id }}>`.
- No project: show nothing (or an admin-only "Creează proiect" button).
- Extract it as `ProjectFundingSummary.tsx` with `IProps`, since the page card reuses
  the same progress bar piece.

### 3. Page `/project/$projectId`
Route file `routes/project.$projectId.tsx`, component `features/projects/components/project/ProjectPage.tsx`.

Layout: a two-column grid on `lg`: main content (left, ~2/3) and a **sticky** card
(right, `lg:sticky lg:top-6`). On mobile the card moves to the top (or becomes a bottom
bar with the "Contribuie" button). Sections, in order:

1. **Place header**: name, address, category / style / year, status, `ImageCarousel`,
   short description and history. Reuse the markup from `PlaceDetails` (extract a shared
   `PlaceSummary` component so it is not copied).
2. **Despre proiect**: description, key facts (area, protection status, ownership,
   cadastral number, current condition), elements to conserve.
3. **Bugetul**: the three scenarios (recommended highlighted), then the budget as an
   accordion of categories A-L, each expanding into line items (quantity, unit, unit
   cost, total, `[CONFIRMAT]/[ESTIMARE]/[IPOTEZĂ]` badge), then overhead, reserve, VAT, total.
4. **Structura finanțării**: stacked bar or donut of `funding_sources` (planned vs
   secured), with status badges.
5. **Transparență**: the section 11 table: per category budget / collected / spent /
   remaining / status and links to documents. Shows 0 everywhere at first, and that's fine.
6. **Calendar**: timeline of the 12 phases over 24 months.
7. **Riscuri**: collapsible table.
8. **Cum contribui**: the donation tiers ("50 MDL = ≈ 0,01 m² de fațadă").
9. **Surse** and the **disclaimer**.

**Floating card** (`ProjectFundingCard.tsx`): "X strâns din Y" (large number), progress
bar, percentage, donors count, days left, **"Contribuie"** button. Now: `onClick` does
nothing, so render it as a `Button` with `disabled={false}` and a `// TODO: navigate to
/payment` (or a toast "În curând"). Later: `navigate({ to: "/project/$projectId/donate" })`.
Behavior of the button: if not authenticated →
`loginWithRedirect({ appState: { returnTo: "/project/<id>/donate" } })`; otherwise
`navigate({ to: "/project/$projectId/donate" })`. (For now, before the payment page
exists, it does nothing.) Show a different state when `status !== "fundraising"` (funded / ended / deadline passed
→ button disabled with the reason).

Charts: add `recharts` (or build bars with plain divs; the donut is the only non-trivial
one, a stacked horizontal bar is enough).

### 4. Admin side (second pass)
Create/edit project form for admins (target, currency, deadline, status, scenarios,
categories). The full structure is large: start with only the top-level fields in a dialog
and import the rest from a JSON file (the seed). The "Creează proiect" action could live in
the place options menu (`PlaceListItem` dropdown).

## Things you may have missed

> Items marked *(later)* are real-world concerns that don't matter for the demo.

**Money and legal**
- **Floats**: use integer minor units everywhere (Python `int`, TypeScript `number` is
  safe up to 9×10^15, enough here).
- **Currency and rate**: the report is dual MDL/EUR with a dated rate. Decide the
  display currency. Don't convert at read time with a hardcoded rate.
- **Overfunding**: what happens past 100% (cap, keep collecting, redirect to another
  category)? `progress_pct` should allow >100, and the bar should clamp visually.
- *(later)* **Fundraising deadline semantics**: all-or-nothing (refund if the target isn't met) or
  keep-what-you-raise? The report suggests the latter (the money funds work in phases),
  but it must be stated on the page. Refund policy and "what if the owner pulls out"
  (the report names the owner agreement as the main risk, 25% probability).
- *(later)* **Who receives the money**: the report says donations must go through a **non-commercial
  organization** so donors can deduct (art. 36 Cod fiscal) and the project account must be
  **separate from the owner's accounts**. Add a `beneficiary` field (legal name, IDNO, IBAN)
  and show it. This is also a requirement for any payment provider.
- *(later)* **Private owner**: the property is private and the project needs the owner's agreement.
  Add `owner_agreement: none | in_negotiation | signed` and show it. Without a signed
  agreement, a public "Contribuie" button is risky.

**Trust and transparency (what the report itself recommends)**
- Keep the `[CONFIRMAT]/[ESTIMARE]/[IPOTEZĂ]` basis and the disclaimer visible, not
  buried. Show the disclaimer near the budget.
- **Campaign gate**: report says no works start without ≥50% firm commitments and ≈14,5%
  cash upfront. Model it as `milestones` the progress bar can show (e.g. tick marks at
  14,5% and 50%).
- Monthly updates, quarterly reports, annual audit: add `updates[]` (news feed with
  date, text, photos) on the project page. Cheap to build and very effective for trust.
- Spending needs an invoice + contract + photo per expense: `documents[]` linked to a
  category, with a `published_at`.
- Reserve rules: `blocked` status and "committee approval" log for the 18% reserve.
- Partners and suppliers are all **unconfirmed**. Don't show them as partners; label
  "furnizori potențiali" or leave out of v1.

**Data and product**
- **Donations ledger** (`donations` collection): `project_id`, `amount`, `currency`,
  `donor_id | anonymous`, `display_name`, `message`, `category_key` (donor picks a
  category, the report allows it), `payment_provider_ref`, `status`, `created_at`. The
  payments page will need it, and `collected_amount`/`donors_count` become aggregates of
  it. Design the project model now so a webhook can do `$inc`.
- **Idempotency** for the future payment webhook (provider reference unique index).
- **Donor wall** ("nume în lista donatorilor" for 5.000 MDL donations in the report) and
  an opt-out for anonymity (GDPR consent, minimal data).
- **Share / OG tags**: social-share preview image and text for `/project/{id}`
  (needs a title and image in the project). A fundraising page lives or dies by sharing.
- **Map**: highlight places with active campaigns (a ring or badge on the marker) and add a
  "Doar proiecte active" filter to the filters dialog. Needs `has_project` in `PlaceFilters`.
- **Status vs `Place.status`**: place status (`at risk / planned / restored`) and project
  status overlap. Suggestion: project `completed` should trigger place `restored`, and a
  new project could set the place to `planned`. Decide who owns the transition.
- **Historical layers**: the report has "Integrare în harta Temeliile Arhivate" and 3D
  scans / AR / VR in category J. Reserve a `media` list (3D model URL, before/after
  photos) on the project for later.
- **Roles**: only admins create or edit projects (existing `_ensure_admin`). Consider
  an `owner`/`manager` role per project later (the PM in the report).
- **Localization**: UI is Romanian. Keep project text fields in Romanian only for now,
  and avoid i18n objects until needed. The report mentions multilingual QR content.
- **Accessibility**: the progress bar needs `role="progressbar"` with `aria-valuenow`,
  and amounts should not rely on color alone.
- **Caching**: place list is cached under `["places", filters]`. After a donation or
  project edit invalidate `["places"]` and `["projects", id]` so the sidebar and page
  stay in sync.
- **Report staleness**: store `report_date` and show "Raport actualizat la 30.09.2026".

## Suggested order of work

1. Clean up the leftover ticketing code and decide the route (`/project/$projectId`).
2. Backend: `models/project.py`, repository, `ProjectSummary`, join in
   `PlacesRepository`, tests.
3. Seed the Nazarov project from the report. Check the API by hand.
4. Frontend: types, money helpers, `ProjectFundingSummary` in `PlaceDetails`,
   "Afla mai multe" link.
5. `/project/$projectId` page with the header, funding card and budget sections.
6. Remaining sections: funding structure, transparency, timeline, risks, tiers, sources.
7. Admin create/edit, updates feed, map badges and the "active campaigns" filter.
8. Later: donations ledger, payment page behind "Contribuie", receipts and refunds.

## Open questions

None blocking. All earlier questions are settled in "Confirmed decisions".
