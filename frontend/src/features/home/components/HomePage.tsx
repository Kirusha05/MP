import { ArrowDown, ArrowRight } from 'lucide-react';
import { buildings, objectives } from './content';
import { BuildingPhoto, ExploreLink, SectionHeading } from './Editorial';
import { ExploreCity, Opportunities, PastPresentFuture } from './InteractiveSections';
import './home.css';

export function HomePage() {
  return <div className="muralis-home">
    <section className="home-section home-hero" aria-labelledby="home-title">
      <div className="home-hero-copy"><p className="home-kicker">MURALIS / Patrimoniu & tehnologie</p><h1 id="home-title">Clădiri. Povești.<br /><em>O nouă viață.</em></h1><p className="home-hero-description">Documentăm patrimoniul arhitectural al Chișinăului și explorăm, prin tehnologie, posibilitățile sale de viitor.</p><p>O inițiativă a patru studenți Data Science, FCIM, UTM. Un punct de întâlnire între cercetare, arhitectură și instrumente digitale.</p><div className="home-actions"><ExploreLink /><a className="home-text-button" href="#despre-muralis">Cunoaște proiectul <ArrowDown size={17} aria-hidden="true" /></a></div><div className="home-hero-footnote"><span>Chișinău, Republica Moldova</span><span>Platformă în dezvoltare</span></div></div>
      <BuildingPhoto building={buildings[0]} eager />
    </section>
    <nav className="home-section-nav" aria-label="Secțiunile paginii Home"><div><a href="#despre-muralis">Proiectul</a><a href="#obiective">Obiective</a><a href="#exploreaza-orasul">Clădiri & hartă</a><a href="#oportunitati">Oportunități <ArrowRight size={14} aria-hidden="true" /></a></div></nav>
    <section className="home-section home-about" id="despre-muralis">
      <SectionHeading number="01" label="Despre MURALIS" title="Patrimoniu cultural. Inițiativă studențească."><p>MURALIS este un proiect inițiat de patru studenți ai programului Data Science, din cadrul Facultății Calculatoare, Informatică și Microelectronică a Universității Tehnice a Moldovei.</p></SectionHeading>
      <div className="home-about-copy"><p>Dezvoltăm o platformă digitală dedicată patrimoniului arhitectural al Centrului Vechi al Chișinăului. Reunim informații despre clădiri, fotografii și localizări pentru a face documentarea mai ușor de consultat.</p><p>Folosim competențele de analiză a datelor și dezvoltare software într-un proiect cu o miză culturală: accesul la informație și explorarea unor posibilități de conservare și reutilizare.</p><div className="home-team"><strong>4</strong><span>studenți fondatori<br /><b>Data Science · FCIM · UTM</b></span></div></div>
    </section>
    <section className="home-why"><div className="home-section home-why-grid"><BuildingPhoto building={buildings[1]} /><div><SectionHeading number="02" label="De ce există MURALIS" title="Mai întâi, să cunoaștem ce vrem să păstrăm." /><p>Informațiile despre o clădire pot fi răspândite între arhive, publicații, fotografii și surse locale. Pentru cine începe o cercetare, identificarea și compararea lor cer timp.</p><p>MURALIS își propune să organizeze aceste materiale și să facă vizibilă legătura dintre clădire, istoricul ei și contextul urban.</p><p>Documentarea susține înțelegerea patrimoniului. Conservarea și intervențiile efective au nevoie de specialiști, resurse și decizii separate de platforma digitală.</p></div></div></section>
    <section className="home-section" id="obiective"><SectionHeading number="03" label="Obiectivele noastre" title="Ce ne propunem să construim." /><div className="home-objectives">{objectives.map(({ icon: Icon, title, text }, index) => <article key={title}><div><Icon size={27} strokeWidth={1.4} aria-hidden="true" /><span>0{index + 1}</span></div><h3>{title}</h3><p>{text}</p></article>)}</div></section>
    <ExploreCity />
    <PastPresentFuture />
    <Opportunities />
    <section className="home-final"><div className="home-section"><div><p className="home-kicker">MURALIS / Descoperă. Înțelege. Participă.</p><h2>Începe cu orașul.<br /><em>Continuă cu o idee.</em></h2><p>Explorează clădirile sau descoperă unde experiența ta ar putea contribui la dezvoltarea proiectului.</p></div><div className="home-actions"><ExploreLink /><a href="#oportunitati" className="home-text-button">Vezi oportunitățile <ArrowRight size={18} aria-hidden="true" /></a></div></div><p className="home-scope">MURALIS este în dezvoltare. Nu colectăm donații prin această pagină și nu anunțăm lucrări de restaurare sau stagii active.</p></section>
  </div>;
}
