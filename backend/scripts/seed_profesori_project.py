"""Create the Casa Profesorilor Gimnaziului nr. 1 restoration project from the financial report.

Run from the backend folder:
    uv run python -m scripts.seed_profesori_project [--place-id <ObjectId> | --place-name profesorilor] [--replace]

The place must already exist (create it in the app first). Refuses to touch a place that
already has a project unless --replace is given (which also resets collected amounts).
"""
from datetime import datetime, timezone

from models import CreateProjectRequest
from scripts import profesori_data as d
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
            "title": "Restaurarea și revitalizarea Casei cu locuințele profesorilor Gimnaziului nr. 1",
            "short_description": "Restaurare completă a casei de colț de la Bănulescu-Bodoni 16, monument național din 1853–1854 aflat în ruină parțială, cu digitalizare și transparență financiară deplină.",
            "description": (
                "Proiect „Temeliile Arhivate”: restaurarea completă a Casei cu locuințele profesorilor "
                "Gimnaziului nr. 1 pentru băieți (str. Mitropolit Gavriil Bănulescu-Bodoni 16, colț cu "
                "str. București), construită în 1853–1854 ca bloc secundar al cartierului spitalului "
                "militar. Monument național de arhitectură și istorie, cu zidărie de piatră aparentă, "
                "turn de colț cu pinacle și portic cu coloane doric, aflat în ruină parțială. Bugetul "
                "recomandat acoperă cercetarea, lucrările de urgență, consolidarea structurală și "
                "refacerea acoperișului, restaurarea fațadei de piatră, instalațiile moderne, "
                "accesibilitatea și digitalizarea clădirii. Fiecare cheltuială se publică cu factură, "
                "contract și fotografie."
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
    run(build_request, "profesorilor")
