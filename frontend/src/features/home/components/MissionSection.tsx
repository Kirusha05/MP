import type { CSSProperties } from 'react';
import { ArrowRight } from 'lucide-react';
import archPhoto from '@/assets/arch-photo.webp';

// Where "Citește mai mult" leads. The "Despre proiect" page is not built yet,
// so this matches its menu link; change it here when the page exists.
const ABOUT_PAGE = '#';

// Triumphal Arch, Chișinău: cut-out photo, plus a simplified pencil sketch of it (plain geometric
// capitals and cornices) drawn in the photo's own 1151 x 1367 pixels, so the sketch sits exactly
// on the building.
const ARCH_SIZE = { width: 1151, height: 1367 };

const rect = (left: number, top: number, right: number, bottom: number) =>
  `M${left} ${bottom} V${top} H${right} V${bottom} Z`;

// A column, from the ground up: flared base, the two edges of the shaft, tapered capital
const column = (left: number, right: number) => [
  `M${left - 14} 1132 L${left - 4} 1110 H${right + 4} L${right + 14} 1132`,
  `M${left} 1110 V690 M${right} 1110 V690`,
  `M${left - 4} 690 V678 H${right + 4} V690 M${left - 2} 678 L${left - 14} 615 H${right + 14} L${right + 2} 678`,
];

// In the order they are drawn, as if the arch were built from the ground up
const ARCH_LINES = [
  // plinths and podiums
  rect(25, 1290, 430, 1320),
  rect(720, 1290, 1125, 1320),
  rect(45, 1132, 400, 1290),
  rect(745, 1132, 1105, 1290),
  // gate
  'M400 1290 V655 H745 V1290',
  'M445 1290 V750 H705 V1290',
  // columns and the side walls
  ...column(130, 200),
  ...column(315, 380),
  ...column(765, 832),
  ...column(945, 1015),
  'M55 1132 V522',
  'M1095 1132 V522',
  // entablature and lower cornice
  'M55 612 H1095',
  'M40 505 V522 H1110 V505',
  'M30 505 L10 455 H1140 L1120 505 Z',
  // attic: ledge, walls, pilasters, panels, the clock's frame
  'M75 455 V437 H400 V448 H745 V437 H1075 V455',
  'M85 437 V110',
  'M1060 437 V110',
  'M85 150 H1060',
  rect(135, 110, 195, 437),
  rect(318, 110, 375, 437),
  rect(770, 110, 828, 437),
  rect(950, 110, 1005, 437),
  rect(212, 185, 298, 415),
  rect(845, 185, 931, 415),
  'M400 150 V437',
  'M745 150 V437',
  // top cornice and roofline
  'M60 110 L40 95 V72 H1105 V95 L1085 110 Z',
  'M75 72 V50 H105 V38 H135 V28 H195 V38 H318 V28 H375 V38 H770 V28 H828 V38 H950 V28 H1005 V38 H1045 V50 H1075 V72',
  // clock: dial, the four hour marks, hands
  'M571 205 A118 118 0 1 1 570.9 205',
  'M571 228 V252 M666 323 H642 M571 418 V394 M476 323 H500',
  'M563 316 L527 284 M579 327 L645 362 M571 315 A8 8 0 1 1 570.9 315',
];

// Faint construction lines drawn first, as an architect would lay out a sketch: the levels of
// the two cornices and the entablature, and the arch's central axis.
const GUIDES = ['M-80 72 H1230', 'M-80 455 H1230', 'M-80 612 H1230', 'M571 -60 V940'];

// Fixed pseudo-random numbers, so the sketch looks the same on every visit
let seed = 11;
const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const jitter = (amount: number) => (random() - .5) * 2 * amount;
const round = (value: number) => value.toFixed(1);

// Turns a clean outline into a pencil sketch: every straight line runs a little past its ends
// and is traced twice, slightly apart; every circle is drawn twice, slightly off.
function toSketch(outline: string) {
  const tokens = outline.match(/[MHVLZA]|-?[\d.]+/g) ?? [];
  const strokes: string[] = [];
  let index = 0;
  const next = () => Number(tokens[index++]);
  let x = 0, y = 0, startX = 0, startY = 0;

  const line = (x1: number, y1: number, x2: number, y2: number) => {
    const length = Math.hypot(x2 - x1, y2 - y1) || 1;
    const [dx, dy] = [(x2 - x1) / length, (y2 - y1) / length];
    [.8, 2.4].forEach(wobble => {
      const [before, after] = [6 + random() * 16, 6 + random() * 16];
      strokes.push(`M${round(x1 - dx * before + jitter(wobble))} ${round(y1 - dy * before + jitter(wobble))}`
        + ` L${round(x2 + dx * after + jitter(wobble))} ${round(y2 + dy * after + jitter(wobble))}`);
    });
  };

  while (index < tokens.length) {
    const command = tokens[index++];
    if (command === 'M') { x = startX = next(); y = startY = next(); }
    else if (command === 'L') { const [toX, toY] = [next(), next()]; line(x, y, toX, toY); [x, y] = [toX, toY]; }
    else if (command === 'H') { const toX = next(); line(x, y, toX, y); x = toX; }
    else if (command === 'V') { const toY = next(); line(x, y, x, toY); y = toY; }
    else if (command === 'Z') { line(x, y, startX, startY); [x, y] = [startX, startY]; }
    else if (command === 'A') {
      // Only full circles are used, starting at their top point
      const radius = next();
      index += 6;
      [0, 1].forEach(pass => {
        const r = radius + (pass ? radius * .025 + 1 : 0);
        const [cx, cy] = [x + jitter(pass * 2), y + radius + jitter(pass * 2)];
        strokes.push(`M${round(cx)} ${round(cy - r)} A${round(r)} ${round(r)} 0 1 1 ${round(cx - .1)} ${round(cy - r)}`);
      });
    }
  }
  return strokes.join(' ');
}

const SKETCH = [
  ...GUIDES.map(guide => ({ d: guide, guide: true })),
  ...ARCH_LINES.map(outline => ({ d: toSketch(outline), guide: false })),
];

// A short "about" note; the full story lives on the "Despre proiect" page.
export function MissionSection() {
  return <section className="home-intro-about" id="despre-proiect" aria-labelledby="home-intro-about-title">
    {/* The upper part of the arch, on the left, fading into the page and a little under the text:
        first sketched line by line, then its photo fades in and the lines fade away */}
    <div className="home-intro-about-media" aria-hidden="true">
      <div className="home-intro-about-arch">
        <img className="home-intro-about-arch-photo" src={archPhoto} alt="" loading="lazy" />
        <svg className="home-intro-about-arch-lines" viewBox={`0 0 ${ARCH_SIZE.width} ${ARCH_SIZE.height}`}>
          {/* Pencil texture: a fine grain breaks up each stroke, and a slow ripple makes it slightly uneven */}
          <filter id="home-arch-pencil" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="4" result="grain" />
            <feColorMatrix in="grain" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  2.2 0 0 0 -.45" result="grainMask" />
            <feComposite in="SourceGraphic" in2="grainMask" operator="in" result="grained" />
            <feTurbulence type="fractalNoise" baseFrequency=".015" numOctaves="2" seed="9" result="ripple" />
            <feDisplacementMap in="grained" in2="ripple" scale="5" xChannelSelector="R" yChannelSelector="G" />
          </filter>
          <g filter="url(#home-arch-pencil)">
            {SKETCH.map(({ d, guide }, index) => <path key={index} d={d} pathLength={1} className={guide ? 'is-guide' : undefined} style={{ '--line': index } as CSSProperties} />)}
          </g>
        </svg>
      </div>
    </div>
    <div className="home-intro-about-copy">
      <p className="home-intro-about-kicker">Despre MURALIS</p>
      <h2 id="home-intro-about-title"><span>Salvăm clădirile</span> <em>care dau culoare Chișinăului</em></h2>
      <p>MURALIS este o platformă civică dedicată patrimoniului arhitectural al Chișinăului, pornită din inițiativa a patru studenți ai Universității Tehnice a Moldovei. Reunim oameni, informații și resurse pentru ca clădirile istorice să fie cunoscute, îngrijite și redate comunității.</p>
      <a className="home-story-link" href={ABOUT_PAGE}>Citește mai mult despre proiect <ArrowRight size={15} strokeWidth={1.5} aria-hidden="true" /></a>
    </div>
  </section>;
}
