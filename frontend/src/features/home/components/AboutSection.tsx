import { Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { useGetPlaces } from '@/features/explore/hooks/useGetPlaces';
import { CountUp } from './CountUp';

// Buildings shown in the gallery: matched by name in the database, using one of their photos.
const FEATURED = [
  { match: 'Nazarov', photo: 1 },
  { match: 'Derojinschi', photo: 1 },
  { match: 'Moara Roșie', photo: 0 },
];

export function AboutSection() {
  // Live data: the numbers and photos follow whatever is in the database.
  const { data: places = [] } = useGetPlaces();
  const years = places.map(place => place.yearBuilt).filter(year => year > 0);
  const photoCount = places.reduce((total, place) => total + place.photo_urls.length, 0);
  const featured = FEATURED.flatMap(({ match, photo }) => {
    const place = places.find(item => item.name.includes(match));
    const src = place?.photo_urls[photo] ?? place?.photo_urls[0];
    return place && src ? [{ place, src }] : [];
  });
  const stats = places.length ? [
    { value: places.length, label: ['clădiri', 'documentate'] },
    { value: Math.min(...years), label: ['anul celei', 'mai vechi'] },
    { value: photoCount, label: ['fotografii', 'în arhivă'] },
  ] : [];

  return <section className="home-story" id="despre-muralis" aria-labelledby="home-story-title">
    <div className="home-story-copy">
      <p className="home-story-kicker">Arhiva MURALIS</p>
      <h2 id="home-story-title"><span>Unde istoria</span> <em>își spune povestea.</em></h2>
      <p>Fiecare clădire din arhivă are o fișă cu istoria, fotografiile și starea ei de azi. Așa știm ce merită salvat și de ce are nevoie fiecare loc.</p>
      {stats.length > 0 && <dl className="home-story-stats">
        {stats.map(stat => <div key={stat.label[0]}><dt>{stat.label[0]}<br />{stat.label[1]}</dt><dd><CountUp value={stat.value} /></dd></div>)}
      </dl>}
      <Link className="home-story-link" to="/explore">Explorează arhiva <ArrowRight size={15} strokeWidth={1.5} aria-hidden="true" /></Link>
    </div>
    <div className="home-story-gallery">
      {featured.map(({ place, src }) => <Link key={place.id} to="/explore" className="home-story-photo">
        <span className="home-story-photo-image"><img src={src} alt={`Clădirea ${place.name}`} loading="lazy" /></span>
        <span><strong>{place.name}</strong>{place.yearBuilt > 0 && <small>{place.yearBuilt}</small>}</span>
      </Link>)}
    </div>
  </section>;
}
