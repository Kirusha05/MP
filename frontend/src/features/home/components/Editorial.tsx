import { useState } from 'react';
import { heroPhoto } from './content';
import dividerCenter from '@/assets/divider-center.png';
import dividerCap from '@/assets/divider-cap.png';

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
export function HeroPhoto() {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return <figure className="home-hero-media">
    <img src={heroPhoto.image} alt={`Fațada clădirii ${heroPhoto.name}`} fetchPriority="high" onError={() => setFailed(true)} />
    <figcaption>{heroPhoto.name}, foto <a href={heroPhoto.source} target="_blank" rel="noreferrer">Diego Delso</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a>, încadrare adaptată</figcaption>
  </figure>;
}
