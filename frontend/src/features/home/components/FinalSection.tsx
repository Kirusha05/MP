import { Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { useGetPlaces } from '@/features/explore/hooks/useGetPlaces';

// Organ Hall at sunset, Photobank MD on Wikimedia Commons, CC0 (no attribution required):
// https://commons.wikimedia.org/wiki/File:%D0%9E%D1%80%D0%B3%D0%B0%D0%BD%D0%BD%D1%8B%D0%B9_%D0%B7%D0%B0%D0%BB,_%D0%9A%D0%B8%D1%88%D0%B8%D0%BD%D0%B5%D0%B2,_%D0%A0%D0%B5%D1%81%D0%BF%D1%83%D0%B1%D0%BB%D0%B8%D0%BA%D0%B0_%D0%9C%D0%BE%D0%BB%D0%B4%D0%BE%D0%B2%D0%B0_Sala_cu_orga,_Chisinau,_Republica_Moldova_Organ_Hall,_Chisinau,_Republic_of_Moldova_(50698302796).jpg
const PHOTO = 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/%D0%9E%D1%80%D0%B3%D0%B0%D0%BD%D0%BD%D1%8B%D0%B9_%D0%B7%D0%B0%D0%BB%2C_%D0%9A%D0%B8%D1%88%D0%B8%D0%BD%D0%B5%D0%B2%2C_%D0%A0%D0%B5%D1%81%D0%BF%D1%83%D0%B1%D0%BB%D0%B8%D0%BA%D0%B0_%D0%9C%D0%BE%D0%BB%D0%B4%D0%BE%D0%B2%D0%B0_Sala_cu_orga%2C_Chisinau%2C_Republica_Moldova_Organ_Hall%2C_Chisinau%2C_Republic_of_Moldova_%2850698302796%29.jpg/1920px-thumbnail.jpg';

// Closing call to action: a sunset photo fading into the green, the last words and two ways in.
export function FinalSection() {
  const { data: places = [] } = useGetPlaces();
  const project = (places.find(place => place.project?.status === 'fundraising') ?? places.find(place => place.project))?.project;

  return <section className="home-closing" aria-labelledby="home-closing-title">
    <div className="home-closing-photo" aria-hidden="true"><img src={PHOTO} alt="" loading="lazy" /></div>
    <div className="home-closing-inner">
      <p className="home-closing-kicker">Alătură-te</p>
      <h2 id="home-closing-title"><span><span className="home-closing-quote" aria-hidden="true">“</span>Fiecare clădire salvată</span> <em>este o poveste păstrată</em></h2>
      <p>Orașul își păstrează istoria doar dacă avem grijă de ea. Alege o clădire, urmărește-i povestea și ajută-ne să o readucem la viață.</p>
      <div className="home-closing-actions">
        {project
          ? <Link className="home-hero-button home-closing-primary" to="/project/$projectId" params={{ projectId: project.id }}>Susține un proiect <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" /></Link>
          : null}
        <Link className="home-hero-button home-closing-secondary" to="/explore">Explorează harta</Link>
      </div>
    </div>
  </section>;
}
