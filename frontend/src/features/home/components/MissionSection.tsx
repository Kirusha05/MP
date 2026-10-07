import { ArrowRight } from 'lucide-react';

// Where "Citește mai mult" leads. The "Despre proiect" page is not built yet,
// so this matches its menu link; change it here when the page exists.
const ABOUT_PAGE = '#';

// A short "about" note; the full story lives on the "Despre proiect" page.
export function MissionSection() {
  return <section className="home-intro-about" id="despre-proiect" aria-labelledby="home-intro-about-title">
    <div>
      <p className="home-intro-about-kicker">Despre MURALIS</p>
      <h2 id="home-intro-about-title"><span>Salvăm clădirile</span> <em>care dau culoare Chișinăului</em></h2>
    </div>
    <div>
      <p>MURALIS este o platformă civică dedicată patrimoniului arhitectural al Chișinăului, pornită din inițiativa a patru studenți ai Universității Tehnice a Moldovei. Reunim oameni, informații și resurse pentru ca clădirile istorice să fie cunoscute, îngrijite și redate comunității.</p>
      <a className="home-story-link" href={ABOUT_PAGE}>Citește mai mult despre proiect <ArrowRight size={15} strokeWidth={1.5} aria-hidden="true" /></a>
    </div>
  </section>;
}
