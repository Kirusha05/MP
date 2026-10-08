"""Create the Casa Kligman restoration project from the financial report.

Run from the backend folder:
    uv run python -m scripts.seed_kligman_project [--place-id <ObjectId> | --place-name Kligman] [--replace]

The place must already exist (create it in the app first). Refuses to touch a place that
already has a project unless --replace is given (which also resets collected amounts).
"""
from datetime import datetime, timezone

from models import CreateProjectRequest
from scripts import kligman_data as d
from scripts.seeding import run


def build_request(place_id: str) -> CreateProjectRequest:
    categories = [
        {
            "key": key,
            "name": name,
            "budget_amount": d.mdl(budget),
            "status": "not_started",
            "documents_required": "facturi, contracte, procese-verbale",
            "items": items,
        }
        for key, name, budget, _net_eur, items in d.CATEGORIES
    ]
    reserve_key, reserve_name, reserve_budget = d.RESERVE
    categories.append(
        {
            "key": reserve_key,
            "name": reserve_name,
            "budget_amount": d.mdl(reserve_budget),
            "status": "blocked",
            "documents_required": d.DOCS_REQUIRED[reserve_key],
            "items": [],
        }
    )
    return CreateProjectRequest.model_validate(
        {
            "place_id": place_id,
            "title": "Restaurarea și revitalizarea Casei Kligman",
            "short_description": "Restaurare completă a vilei urbane Moisei Kligman din Chișinău, monument național, cu digitalizare și transparență financiară deplină.",
            "description": (
                "Proiect „Temeliile Arhivate”: restaurarea completă a Casei Kligman "
                "(bd. Ștefan cel Mare și Sfânt 113), vilă neoclasică din 1897–1898 cu o grădină de "
                "iarnă neogotică, monument național aflat în stare avansată de degradare și "
                "administrat de Muzeul Național de Artă. Face parte dintr-un ansamblu cu Casa Herța. "
                "Bugetul recomandat acoperă cercetarea, consolidarea structurală, restaurarea "
                "porticului, a fațadei și a grădinii de iarnă, instalațiile moderne, accesibilitatea, "
                "amenajarea curții și digitalizarea clădirii. Fiecare cheltuială se publică cu "
                "factură, contract și fotografie."
            ),
            "status": "fundraising",
            "target_amount": d.TARGET,
            "eur_rate": d.RATE,
            "rate_date": d.RATE_DATE,
            "pre_construction_cash": d.PRE_CONSTRUCTION_CASH,
            "min_commitment_pct": 50,
            # Placeholder campaign dates: the report only gives a 30-month duration
            "fundraising_starts_at": datetime(2026, 10, 8, tzinfo=timezone.utc),
            "fundraising_deadline": datetime(2027, 9, 30, 23, 59, 59, tzinfo=timezone.utc),
            "estimated_duration_months": 30,
            "facts": d.FACTS,
            "scenarios": d.SCENARIOS,
            "budget_categories": categories,
            "budget_adjustments": d.ADJUSTMENTS,
            "funding_sources": d.FUNDING_SOURCES,
            "donation_tiers": d.DONATION_TIERS,
            "phases": [
                {"order": o, "name": n, "start_month": s, "end_month": e,
                 "budget_amount": d.mdl(b), "activities": a}
                for o, n, s, e, b, a in d.PHASES
            ],
            "risks": [
                {"name": n, "probability_pct": p, "impact_amount": d.eur(i),
                 "mitigation": m, "reserve_needed": d.eur(r)}
                for n, p, i, m, r in d.RISKS
            ],
            "sources": [{"ref": r, "title": t, "url": u} for r, t, u in d.SOURCES],
            "disclaimer": d.DISCLAIMER,
            "report_date": "2026-10-07",
        }
    )


if __name__ == "__main__":
    run(build_request, "Kligman")
