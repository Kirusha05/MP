import { lazy, Suspense, useState, type KeyboardEvent } from 'react';
import { ArrowRight, Plus, Minus } from 'lucide-react';
import { buildings, perspectives, opportunities } from './content';
import { BuildingPhoto, ExploreLink, SectionHeading } from './Editorial';

const HomeMap = lazy(() => import('./HomeMap'));

export function ExploreCity() {
  const [selected, setSelected] = useState(0);
  const [showMap, setShowMap] = useState(false);
  return <section className="home-section" id="exploreaza-orasul" aria-label="Explorează orașul">
    <SectionHeading number="04" label="Explorează orașul" title="Începe cu o clădire." />
    <p className="home-intro">Două repere arhitecturale pentru a începe explorarea. Selecția finală a clădirilor documentate va fi stabilită de echipă.</p>
    <div className="home-building-grid">{buildings.map((building, index) => <article className={`home-building ${selected === index ? 'is-selected' : ''}`} key={building.name}>
      <BuildingPhoto building={building} />
      <div className="home-building-copy"><p className="home-kicker">{building.type}</p><h3>{building.name}</h3><p>{building.description}</p><button className="home-text-button" aria-expanded={selected === index} aria-controls={`building-detail-${index}`} onClick={() => setSelected(index)}>Privește mai aproape <ArrowRight size={17} aria-hidden="true" /></button>{selected === index && <p id={`building-detail-${index}`} className="home-building-detail">{building.detail}</p>}</div>
    </article>)}</div>
    <div className="home-map-heading"><div><h3>De la fotografie, la locul de pe hartă.</h3><p>Explorează centrul orașului și locurile disponibile în platformă.</p></div><ExploreLink /></div>
    {showMap ? <Suspense fallback={<div className="home-map-placeholder" role="status">Se încarcă harta…</div>}><HomeMap /></Suspense> : <div className="home-map-placeholder"><span className="home-kicker">Chișinău / 47.02° N · 28.84° E</span><h3>Explorează harta aici.</h3><p>Deschide previzualizarea, deplasează harta și selectează marcajele.</p><button className="home-button" onClick={() => setShowMap(true)}>Activează harta interactivă <ArrowRight size={18} aria-hidden="true" /></button></div>}
  </section>;
}

export function PastPresentFuture() {
  const [active, setActive] = useState(0);
  function handleKeys(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number;
    if (event.key === 'ArrowRight') next = (index + 1) % perspectives.length;
    else if (event.key === 'ArrowLeft') next = (index + perspectives.length - 1) % perspectives.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = perspectives.length - 1;
    else return;
    event.preventDefault(); setActive(next); document.getElementById(`perspective-tab-${next}`)?.focus();
  }
  const item = perspectives[active];
  return <section className="home-perspectives"><div className="home-section">
    <SectionHeading number="05" label="Cum funcționează platforma" title="Trecut. Prezent. Viitor." />
    <p className="home-intro">Trei perspective asupra aceleiași clădiri. Alege o etapă pentru a vedea ce poți consulta acum și ce pregătim.</p>
    <div role="tablist" aria-label="Perspective asupra patrimoniului" className="home-tabs">{perspectives.map((p, index) => <button key={p.label} id={`perspective-tab-${index}`} role="tab" aria-selected={active === index} aria-controls={`perspective-panel-${index}`} tabIndex={active === index ? 0 : -1} onClick={() => setActive(index)} onKeyDown={e => handleKeys(e, index)}>{p.label}<span>0{index + 1}</span></button>)}</div>
    <div role="tabpanel" id={`perspective-panel-${active}`} aria-labelledby={`perspective-tab-${active}`} tabIndex={0} className="home-perspective-panel"><span className="home-kicker">{item.eyebrow}</span><h3>{item.title}</h3><p>{item.text}</p><div className="home-availability"><strong>{item.status}</strong><p>{item.next}</p></div></div>
  </div></section>;
}

export function Opportunities() {
  const [active, setActive] = useState<number | null>(0);
  return <section className="home-section home-opportunities" id="oportunitati">
    <SectionHeading number="06" label="Oportunități" title="Un proiect deschis mai multor perspective."><p>Documentarea patrimoniului are nevoie de competențe diferite. Acestea sunt direcțiile în care ne propunem să dezvoltăm colaborări.</p></SectionHeading>
    <div>{opportunities.map((item, index) => <article className="home-opportunity" key={item.label}><h3><button aria-expanded={active === index} aria-controls={`opportunity-${index}`} id={`opportunity-button-${index}`} onClick={() => setActive(active === index ? null : index)}><span><small>0{index + 1}</small>{item.label}</span>{active === index ? <Minus aria-hidden="true" size={20} /> : <Plus aria-hidden="true" size={20} />}</button></h3>{active === index && <div role="region" aria-labelledby={`opportunity-button-${index}`} id={`opportunity-${index}`} className="home-opportunity-body"><h4>{item.title}</h4><p>{item.text}</p><ul>{item.items.map(text => <li key={text}>{text}</li>)}</ul><p className="home-note">{item.note}</p></div>}</article>)}</div>
  </section>;
}
