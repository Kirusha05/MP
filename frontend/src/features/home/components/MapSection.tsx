import { lazy, Suspense, useCallback, useRef } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { useGetPlaces } from '@/features/explore/hooks/useGetPlaces';
import { CountUp } from './CountUp';

// The map library is large, so it loads separately from the rest of the page.
const HeritageMap = lazy(() => import('./HeritageMap'));

// On the green band: the map as a framed window, with the text card overlapping its left edge.
export function MapSection() {
  const { data: places = [] } = useGetPlaces();
  const card = useRef<HTMLDivElement>(null);

  const map = useRef<HTMLDivElement>(null);

  // How far the card reaches into the map, measured in layout px (not affected by the page zoom)
  const getLeftInset = useCallback(() => {
    const element = card.current;
    if (!element || !map.current || getComputedStyle(element).position !== 'absolute') return 0;
    return Math.max(0, element.offsetLeft + element.offsetWidth - map.current.offsetLeft);
  }, []);

  return <section className="home-mapsection" aria-labelledby="home-mapsection-title">
    <div className="home-mapsection-stage">
    <div className="home-mapsection-map" ref={map}>
      <Suspense fallback={<div className="home-heritage-map" />}>
        {places.length > 0 && <HeritageMap places={places} getLeftInset={getLeftInset} />}
      </Suspense>
    </div>
    <div className="home-mapsection-card" ref={card}>
      <p className="home-mapsection-kicker">Harta patrimoniului</p>
      <h2 id="home-mapsection-title"><span>Descoperă clădirile</span> <em>pe harta orașului</em></h2>
      <p>Fiecare punct de pe hartă este o clădire cu istoria ei. Treci cu mouse-ul peste el ca să afli ce este, folosește rotița ca să mărești harta, apoi deschide harta completă pentru fișa întreagă.</p>
      {places.length > 0 && <p className="home-mapsection-count"><CountUp value={places.length} /> <span>clădiri pe hartă</span></p>}
      <Link className="home-hero-button home-mapsection-button" to="/explore">Deschide harta completă <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" /></Link>
    </div>
    </div>
  </section>;
}
