import { useState, type ReactNode } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowUpRight, Landmark } from 'lucide-react';
import { buildings } from './content';

export function SectionHeading({ number, label, title, children }: { number: string; label: string; title: string; children?: ReactNode }) {
  return <div className="home-heading"><p className="home-kicker"><span>{number}</span> {label}</p><h2>{title}</h2>{children && <div className="home-intro">{children}</div>}</div>;
}
export function ExploreLink({ children = 'Explorează harta' }: { children?: ReactNode }) {
  return <Link className="home-button" to="/explore">{children}<ArrowUpRight size={18} aria-hidden="true" /></Link>;
}
export function BuildingPhoto({ building, eager = false }: { building: typeof buildings[number]; eager?: boolean }) {
  const [failed, setFailed] = useState(false);
  return <figure className="home-photo">
    {failed ? <div className="home-photo-fallback"><Landmark size={44} aria-hidden="true" /><p>Fotografia nu este disponibilă momentan.</p></div> : <img src={building.image} alt={`Fațada clădirii ${building.name}`} loading={eager ? 'eager' : 'lazy'} onError={() => setFailed(true)} />}
    <figcaption><span>{building.name}</span><a href={building.source} target="_blank" rel="noreferrer">{building.credit}</a>{building.name === 'Casa Herța' && <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">Licență · încadrare adaptată</a>}</figcaption>
  </figure>;
}
