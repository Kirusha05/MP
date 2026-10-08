import { Link } from '@tanstack/react-router';
import { ArrowRight, DraftingCompass, GraduationCap, HandHeart, Images, type LucideIcon } from 'lucide-react';
import { useGetPlaces } from '@/features/explore/hooks/useGetPlaces';

// Where the community / students / specialists cards lead. The "Implică-te" page is not
// built yet, so this matches its menu link; change it here when the page exists.
const INVOLVE_PAGE = '#';

// Faint photo behind the heading: Nativity Cathedral, Chișinău, by Klearchos Kapoutsis,
// CC BY 2.0 (attribution required, shown under the cards).
const BACKDROP = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/16/Catedrala_Nasterea_Domnului_%282471303147%29.jpg/1920px-Catedrala_Nasterea_Domnului_%282471303147%29.jpg',
  source: 'https://commons.wikimedia.org/wiki/File:Catedrala_Nasterea_Domnului_(2471303147).jpg',
  license: 'https://creativecommons.org/licenses/by/2.0/',
};

interface Way {
  icon: LucideIcon;
  title: string;
  text: string;
  ideas: string[];
  action: string;
}

const ways: Way[] = [
  {
    icon: HandHeart,
    title: 'Donează',
    text: 'Susține direct restaurarea unei clădiri și urmărește pe ce se cheltuie fiecare leu.',
    ideas: ['O donație unică sau pentru o parte anume', 'Raport public al cheltuielilor'],
    action: 'Susține un proiect',
  },
  {
    icon: Images,
    title: 'Comunitate',
    text: 'Ajută-ne să completăm istoria clădirilor cu ce știi sau ce ai păstrat.',
    ideas: ['Fotografii vechi și documente', 'Amintiri și informații locale'],
    action: 'Trimite o poveste',
  },
  {
    icon: GraduationCap,
    title: 'Studenți',
    text: 'Aplică ce înveți într-un proiect real, alături de echipa MURALIS.',
    ideas: ['Cercetare și date', 'Web, design și modelare 3D'],
    action: 'Alătură-te echipei',
  },
  {
    icon: DraftingCompass,
    title: 'Specialiști și companii',
    text: 'Arhitecți, istorici și firme care pot da sfaturi, verificări sau resurse.',
    ideas: ['Expertiză în restaurare', 'Mentorat și parteneriate'],
    action: 'Colaborează cu noi',
  },
];

export function InvolveSection() {
  const { data: places = [] } = useGetPlaces();
  // "Donează" leads to the project currently raising funds (or the latest one)
  const project = (places.find(place => place.project?.status === 'fundraising') ?? places.find(place => place.project))?.project;

  return <section className="home-involve" id="implica-te" aria-labelledby="home-involve-title">
    <div className="home-involve-backdrop" aria-hidden="true"><img src={BACKDROP.src} alt="" loading="lazy" /></div>
    <header className="home-involve-head">
      <p className="home-involve-kicker">Implică-te</p>
      <h2 id="home-involve-title"><span>Fiecare poate salva</span> <em>o bucată din oraș</em></h2>
    </header>
    <ul className="home-involve-list">
      {ways.map(({ icon: Icon, title, text, ideas, action }, index) => {
        const content = <>
          <Icon size={26} strokeWidth={1.1} aria-hidden="true" />
          <h3>{title}</h3>
          <p>{text}</p>
          <ul>{ideas.map(idea => <li key={idea}>{idea}</li>)}</ul>
          <span className="home-involve-action">{action} <ArrowRight size={14} strokeWidth={1.5} aria-hidden="true" /></span>
        </>;
        return <li key={title}>
          {index === 0 && project
            ? <Link className="home-involve-card" to="/project/$projectId" params={{ projectId: project.id }}>{content}</Link>
            : <a className="home-involve-card" href={INVOLVE_PAGE}>{content}</a>}
        </li>;
      })}
    </ul>
    <p className="home-involve-credit">Catedrala Nașterea Domnului, foto <a href={BACKDROP.source} target="_blank" rel="noreferrer">Klearchos Kapoutsis</a>, <a href={BACKDROP.license} target="_blank" rel="noreferrer">CC BY 2.0</a></p>
  </section>;
}
