import { Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { buildings, pillars } from './content';
import { AboutSection } from './AboutSection';
import { MissionSection } from './MissionSection';
import { ExploreLink, HeroPhoto, SectionDivider } from './Editorial';
import { ExploreCity, Opportunities, PastPresentFuture } from './InteractiveSections';
import { useRef } from 'react';
import { usePageScale } from './usePageScale';
import { useScrollReveal } from './useScrollReveal';
import './home.css';

export function HomePage() {
  const root = useRef<HTMLDivElement>(null);
  useScrollReveal(root);
  usePageScale();
  return <div className="muralis-home" ref={root}>
    <section className="home-hero" aria-labelledby="home-title">
      <HeroPhoto building={buildings[0]} />
      <div className="home-section home-hero-inner">
        <div className="home-hero-copy">
          <p className="home-kicker">Chișinăul redescoperit</p>
          <h1 id="home-title"><span>Descoperă<br />Chișinăul de ieri.</span> <em>Contribuie la<br />Chișinăul de mâine.</em></h1>
          <p className="home-hero-description">Documentăm patrimoniul arhitectural al Centrului Vechi și explorăm, prin tehnologie, viitorul clădirilor sale.</p>
          <div className="home-actions home-hero-actions">
            <Link className="home-hero-button home-hero-button--primary" to="/explore">Explorează harta <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" /></Link>
            <a className="home-hero-button home-hero-button--secondary" href="#despre-muralis">Cunoaște proiectul</a>
          </div>
        </div>
      </div>
    </section>
    <section className="home-pillars" aria-label="Ce face MURALIS">
      <ul className="home-pillars-list">
        {pillars.map(({ icon: Icon, title, text }) => <li key={title}>
          <Icon size={34} strokeWidth={1.1} aria-hidden="true" />
          <h2>{title}</h2>
          <p>{text}</p>
        </li>)}
      </ul>
    </section>
    <AboutSection />
    <SectionDivider />
    <MissionSection />
    <ExploreCity />
    <PastPresentFuture />
    <Opportunities />
    <section className="home-final"><div className="home-section"><div><p className="home-kicker">MURALIS / Descoperă. Înțelege. Participă.</p><h2>Începe cu orașul.<br /><em>Continuă cu o idee.</em></h2><p>Explorează clădirile sau descoperă unde experiența ta ar putea contribui la dezvoltarea proiectului.</p></div><div className="home-actions"><ExploreLink /><a href="#oportunitati" className="home-text-button">Vezi oportunitățile <ArrowRight size={18} aria-hidden="true" /></a></div></div><p className="home-scope">MURALIS este în dezvoltare. Nu colectăm donații prin această pagină și nu anunțăm lucrări de restaurare sau stagii active.</p></section>
  </div>;
}
