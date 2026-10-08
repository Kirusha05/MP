import { ScrollText, HandCoins, ReceiptText, Hammer, HeartHandshake } from 'lucide-react';

// Hero photo: Casa Herța by Diego Delso, CC BY-SA 4.0 (the credit is shown on the photo).
export const heroPhoto = {
  name: 'Casa Herța',
  image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Villa_de_Vladimir_Hertza%2C_Chisin%C3%A1u%2C_Moldavia%2C_2023-11-03%2C_DD_56.jpg/1920px-Villa_de_Vladimir_Hertza%2C_Chisin%C3%A1u%2C_Moldavia%2C_2023-11-03%2C_DD_56.jpg',
  source: 'https://commons.wikimedia.org/wiki/File:Villa_de_Vladimir_Hertza,_Chisin%C3%A1u,_Moldavia,_2023-11-03,_DD_56.jpg',
};

// What the platform does, shown in the band under the hero.
export const pillars = [
  { icon: ScrollText, title: 'Documentăm', text: 'Istoria, fotografiile și starea clădirilor de patrimoniu, adunate într-un singur loc.' },
  { icon: HandCoins, title: 'Strângem fonduri', text: 'Campanii de donații pentru clădirile care au cea mai mare nevoie de ajutor.' },
  { icon: ReceiptText, title: 'Cheltuieli transparente', text: 'Fiecare sumă primită și fiecare cheltuială, publice și ușor de urmărit.' },
  { icon: Hammer, title: 'Restaurăm', text: 'Lucrări de restaurare și revitalizare, realizate împreună cu specialiști.' },
  { icon: HeartHandshake, title: 'Construim comunitatea', text: 'Oameni, studenți și specialiști care vor un Chișinău viu și îngrijit.' },
];
