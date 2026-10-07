import { BookOpen, ScanLine, Globe2, Users, ScrollText, HandCoins, ReceiptText, Hammer, HeartHandshake } from 'lucide-react';

export const buildings = [
  { name: 'Casa Herța', type: 'Vilă urbană', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Villa_de_Vladimir_Hertza%2C_Chisin%C3%A1u%2C_Moldavia%2C_2023-11-03%2C_DD_56.jpg/1280px-Villa_de_Vladimir_Hertza%2C_Chisin%C3%A1u%2C_Moldavia%2C_2023-11-03%2C_DD_56.jpg', source: 'https://commons.wikimedia.org/wiki/File:Villa_de_Vladimir_Hertza,_Chisin%C3%A1u,_Moldavia,_2023-11-03,_DD_56.jpg', credit: 'Diego Delso · delso.photo · CC BY-SA 4.0 · 2023', description: 'Vila urbană a lui Vladimir Herța, un exemplu de patrimoniu arhitectural din Chișinău. Privește compoziția fațadei și detaliile ornamentale.', detail: 'O fișă documentată reunește identificarea clădirii, fotografii datate și informații istorice cu surse. Fotografia de aici este realizată în 2023; nu certifică starea actuală a clădirii.' },
  { name: 'Primăria Chișinău', type: 'Clădire publică', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/92/Chisinau_City_hall.jpg/1280px-Chisinau_City_hall.jpg', source: 'https://commons.wikimedia.org/wiki/File:Chisinau_City_hall.jpg', credit: 'Mirek237 · Wikimedia Commons · domeniu public', description: 'Clădirea Primăriei, proiectată de Mitrofan Elladi și Alexandru Bernardazzi. Un reper pentru explorarea arhitecturii din centrul orașului.', detail: 'Această fotografie ilustrează arhitectura clădirii. Asocierea imaginilor cu surse și date verificate este un obiectiv al arhivei MURALIS; fotografia nu reprezintă o evaluare a stării de conservare.' },
];

// What the platform does, shown in the band under the hero.
export const pillars = [
  { icon: ScrollText, title: 'Documentăm', text: 'Istoria, fotografiile și starea clădirilor de patrimoniu, adunate într-un singur loc.' },
  { icon: HandCoins, title: 'Strângem fonduri', text: 'Campanii de donații pentru clădirile care au cea mai mare nevoie de ajutor.' },
  { icon: ReceiptText, title: 'Cheltuieli transparente', text: 'Fiecare sumă primită și fiecare cheltuială, publice și ușor de urmărit.' },
  { icon: Hammer, title: 'Restaurăm', text: 'Lucrări de restaurare și revitalizare, realizate împreună cu specialiști.' },
  { icon: HeartHandshake, title: 'Construim comunitatea', text: 'Oameni, studenți și specialiști care vor un Chișinău viu și îngrijit.' },
];

export const objectives = [
  { icon: BookOpen, title: 'Documentarea patrimoniului', text: 'Organizăm informațiile despre clădiri, fotografiile și sursele istorice în fișe ușor de consultat.' },
  { icon: Globe2, title: 'Accesibilitate digitală', text: 'Facem patrimoniul mai ușor de explorat printr-o hartă și o interfață accesibilă de pe telefon sau calculator.' },
  { icon: ScanLine, title: 'Vizualizare arhitecturală', text: 'Ne propunem să prezentăm comparații vizuale și concepte 2D sau 3D pentru anumite clădiri.' },
  { icon: Users, title: 'Implicarea comunității', text: 'Ne propunem să conectăm documentarea studențească cu informații locale și expertiză de specialitate.' },
];

export const perspectives = [
  { label: 'Trecut', eyebrow: '01 / Documentare', title: 'Ce știm despre o clădire?', text: 'Istoricul, utilizările și fotografiile de arhivă ajută la înțelegerea unei clădiri. Sursele și datarea imaginilor trebuie verificate înainte de publicare.', status: 'Disponibil: text istoric în fișele existente', next: 'Planificat: fotografii de arhivă datate și comparație Atunci / Acum.' },
  { label: 'Prezent', eyebrow: '02 / Explorare', title: 'Unde se află și cum o descoperi?', text: 'Harta, adresa, imaginile și descrierea reunesc informațiile de bază într-un singur loc. Fotografiile trebuie citite împreună cu data realizării lor.', status: 'Disponibil: hartă, descrieri și fotografii', next: 'În dezvoltare: căutare și filtre pentru o explorare mai precisă.' },
  { label: 'Viitor', eyebrow: '03 / Propuneri', title: 'Ce utilizări ar putea avea?', text: 'Conceptele de restaurare și reutilizare pot face mai ușor de înțeles potențialul unei clădiri. Ele vor fi marcate ca propuneri, fără a sugera lucrări aprobate sau începute.', status: 'Planificat: concepte și vizualizări arhitecturale', next: 'Modele 3D pentru un grup restrâns de clădiri, în funcție de documentare și resurse.' },
];

export const opportunities = [
  { label: 'Studenți', title: 'Aplică ce înveți într-un proiect real.', text: 'Direcții posibile de colaborare: cercetare, prelucrarea datelor, dezvoltare web, design și modelare 3D.', items: ['Documentarea surselor și organizarea datelor', 'Interfețe și instrumente de explorare', 'Vizualizări arhitecturale'], note: 'Formele de colaborare se stabilesc cu echipa. Nu este un program de stagii sau o ofertă de angajare.' },
  { label: 'Comunitate', title: 'Informațiile locale pot completa arhiva.', text: 'Fotografiile personale, documentele și informațiile despre clădiri pot contribui la o documentare mai bună.', items: ['Identificarea unei clădiri sau fotografii', 'Semnalarea informațiilor care necesită corectare', 'Propunerea unor surse pentru cercetare'], note: 'Un canal de trimitere a materialelor este planificat. Publicarea va necesita verificarea sursei și a drepturilor de utilizare.' },
  { label: 'Companii', title: 'Expertiză și resurse pentru dezvoltare.', text: 'Explorăm posibilitatea unor colaborări pentru infrastructură digitală, mentorat și realizarea vizualizărilor.', items: ['Mentorat tehnic și feedback de produs', 'Resurse pentru digitizare și vizualizare', 'Sprijin pentru dezvoltarea platformei'], note: 'Acestea sunt direcții de colaborare propuse. Nu anunțăm parteneriate sau o campanie de colectare a donațiilor.' },
  { label: 'Specialiști în patrimoniu', title: 'Rigoare în documentare și interpretare.', text: 'Istoricii, arhitecții și specialiștii în conservare pot contribui la verificarea informațiilor și la evaluarea conceptelor.', items: ['Verificarea surselor și datărilor', 'Clarificarea valorii arhitecturale', 'Feedback asupra propunerilor conceptuale'], note: 'Consultarea specialiștilor este o direcție de dezvoltare. Platforma nu înlocuiește expertiza sau autorizarea lucrărilor.' },
];
