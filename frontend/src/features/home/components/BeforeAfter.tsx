import { useState, type CSSProperties } from 'react';

interface IProps {
  before: string;
  after: string;
  beforeLabel: string;
  afterLabel: string;
  alt: string;
}

// Two photos on top of each other; dragging the handle reveals more of one or the other.
// A native range input does the dragging, so it also works with the keyboard and touch.
export function BeforeAfter({ before, after, beforeLabel, afterLabel, alt }: IProps) {
  const [position, setPosition] = useState(50);

  return <div className="home-compare" style={{ '--compare': `${position}%` } as CSSProperties}>
    <img src={after} alt={`${alt}, ${afterLabel.toLowerCase()}`} loading="lazy" />
    <img className="home-compare-before" src={before} alt={`${alt}, ${beforeLabel.toLowerCase()}`} loading="lazy" />
    <span className="home-compare-label home-compare-label--before">{beforeLabel}</span>
    <span className="home-compare-label home-compare-label--after">{afterLabel}</span>
    <span className="home-compare-handle" aria-hidden="true"><span /></span>
    <input
      type="range"
      min={0}
      max={100}
      value={position}
      onChange={event => setPosition(Number(event.target.value))}
      aria-label={`Compară: ${beforeLabel} și ${afterLabel}`}
    />
  </div>;
}
