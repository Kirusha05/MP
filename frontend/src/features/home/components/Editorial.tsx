import { useState, type ReactNode } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowUpRight, Landmark } from 'lucide-react';
import { buildings } from './content';
import dividerCenter from '@/assets/divider-center.png';
import dividerCap from '@/assets/divider-cap.png';

export function SectionHeading({ number, label, title, children }: { number: string; label: string; title: string; children?: ReactNode }) {
  return <div className="home-heading"><p className="home-kicker"><span>{number}</span> {label}</p><h2>{title}</h2>{children && <div className="home-intro">{children}</div>}</div>;
}
export function ExploreLink({ children = 'Explorează harta' }: { children?: ReactNode }) {
  return <Link className="home-button" to="/explore">{children}<ArrowUpRight size={18} aria-hidden="true" /></Link>;
}
// Fine ornamental line used between sections: end caps and the centre motif are
// images, the lines between them are CSS, so the divider can be any length.
export function SectionDivider() {
  return <div className="home-divider" aria-hidden="true">
    <img className="home-divider-cap" src={dividerCap} alt="" />
    <span className="home-divider-line" />
    <img className="home-divider-center" src={dividerCenter} alt="" />
    <span className="home-divider-line" />
    <img className="home-divider-cap home-divider-cap--end" src={dividerCap} alt="" />
  </div>;
}

// Full-bleed hero photo that fades into the page background on the left and bottom.
// Casa Herța by Diego Delso, CC BY-SA 4.0: the licence requires the credit below.
export function HeroPhoto({ building }: { building: typeof buildings[number] }) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  const image = building.image.replace('/1280px-', '/1920px-');
  return <figure className="home-hero-media">
    <img src={image} alt={`Fațada clădirii ${building.name}`} fetchPriority="high" onError={() => setFailed(true)} />
    <figcaption>{building.name}, foto <a href={building.source} target="_blank" rel="noreferrer">Diego Delso</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a>, încadrare adaptată</figcaption>
  </figure>;
}
export function BuildingPhoto({ building, eager = false }: { building: typeof buildings[number]; eager?: boolean }) {
  const [failed, setFailed] = useState(false);
  return <figure className="home-photo">
    {failed ? <div className="home-photo-fallback"><Landmark size={44} aria-hidden="true" /><p>Fotografia nu este disponibilă momentan.</p></div> : <img src={building.image} alt={`Fațada clădirii ${building.name}`} loading={eager ? 'eager' : 'lazy'} onError={() => setFailed(true)} />}
    <figcaption><span>{building.name}</span><a href={building.source} target="_blank" rel="noreferrer">{building.credit}</a>{building.name === 'Casa Herța' && <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">Licență · încadrare adaptată</a>}</figcaption>
  </figure>;
}
