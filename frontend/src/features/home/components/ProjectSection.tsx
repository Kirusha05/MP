import { Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { useGetPlaces } from '@/features/explore/hooks/useGetPlaces';
import { useGetProject } from '@/features/projects/hooks/useGetProject';
import { clampPct, daysLeft, PROJECT_STATUS_LABEL } from '@/features/projects/utils';
import { formatCompactMdl, formatMdl } from '@/lib/money';
import type { Place } from '@/features/explore/types';
import { BeforeAfter } from './BeforeAfter';
import { CountUp } from './CountUp';

// Which photos of the building show "today" and "after restoration", by name in the database.
// Without an entry, the first photo is "today" and the last one "after".
const COMPARE_PHOTOS: Record<string, [number, number]> = {
  Nazarov: [1, 2],
};

// Budget lines shown under "Pe ce se duc banii" (the largest ones, without reserve and management).
const BUDGET_LINES = 4;
const NOT_WORKS = /rezerv|management/i;

function comparePhotos(place: Place) {
  const photos = place.photo_urls;
  const entry = Object.entries(COMPARE_PHOTOS).find(([match]) => place.name.includes(match));
  const [before, after] = entry?.[1] ?? [0, photos.length - 1];
  return { before: photos[before] ?? photos[0], after: photos[after] ?? photos[photos.length - 1] };
}

// The project being funded right now (or the most recent one), with real numbers.
export function ProjectSection() {
  const { data: places = [] } = useGetPlaces();
  const place = places.find(item => item.project?.status === 'fundraising') ?? places.find(item => item.project);
  const summary = place?.project;
  const { data: project } = useGetProject(summary?.id ?? '');

  if (!place || !summary || place.photo_urls.length < 2) return null;

  const { before, after } = comparePhotos(place);
  const days = daysLeft(summary.fundraising_deadline);
  const budget = (project?.budget_categories ?? [])
    .filter(category => !NOT_WORKS.test(category.name))
    .sort((a, b) => b.budget_amount - a.budget_amount)
    .slice(0, BUDGET_LINES);

  return <section className="home-project" aria-labelledby="home-project-title">
    <div className="home-project-frame home-paper">
      <BeforeAfter before={before} after={after} beforeLabel="Azi" afterLabel="După restaurare" alt={place.name} />
      <p className="home-project-frame-caption">{place.name}{place.yearBuilt > 0 && <small>{place.yearBuilt}</small>}</p>
    </div>

    <div className="home-project-copy">
      <p className="home-project-kicker">Proiect de restaurare <span>{PROJECT_STATUS_LABEL[summary.status]}</span></p>
      <h2 id="home-project-title">{project?.title ?? `Restaurarea clădirii ${place.name}`}</h2>
      {project?.short_description && <p className="home-project-description">{project.short_description}</p>}

      <div className="home-project-funding">
        <p className="home-project-amount">
          <CountUp value={summary.collected_amount} format={formatCompactMdl} />
          <span>strânși din {formatMdl(summary.target_amount)}</span>
        </p>
        <div className="home-project-bar" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(clampPct(summary.progress_pct))}>
          <span style={{ width: `${clampPct(summary.progress_pct)}%` }} />
        </div>
        <dl className="home-project-facts">
          <div><dt>finanțat</dt><dd>{Math.round(summary.progress_pct)}%</dd></div>
          <div><dt>donatori</dt><dd>{summary.donors_count}</dd></div>
          {days !== null && <div><dt>zile rămase</dt><dd>{days}</dd></div>}
        </dl>
      </div>

      {budget.length > 0 && <div className="home-project-budget">
        <p>Pe ce se duc banii</p>
        <ul>
          {budget.map(category => <li key={category.name}><span>{category.name}</span><span>{formatCompactMdl(category.budget_amount)}</span></li>)}
        </ul>
      </div>}

      {/* One way in: the project page has the full budget and the donation button */}
      <div className="home-project-actions">
        <Link className="home-hero-button home-hero-button--primary" to="/project/$projectId" params={{ projectId: summary.id }}>Vezi proiectul și bugetul <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" /></Link>
      </div>
    </div>
  </section>;
}
