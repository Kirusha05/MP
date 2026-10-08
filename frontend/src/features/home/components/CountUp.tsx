import { useEffect, useRef, useState } from 'react';

const DURATION_MS = 1400;

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Counts quickly from 0 up to `value` the first time the number scrolls into view.
export function CountUp({ value, format = String }: { value: number; format?: (value: number) => string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (prefersReducedMotion()) return;
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        // The first frame's timestamp can be slightly earlier than `start`, so clamp at 0 too
        const progress = Math.max(0, Math.min(1, (now - start) / DURATION_MS));
        const eased = 1 - (1 - progress) ** 3; // fast start, gentle stop
        setShown(Math.round(value * eased));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  // The final number is reserved invisibly, so the layout does not jump while counting.
  return <span ref={ref} className="home-count">
    <span aria-hidden="true">{format(prefersReducedMotion() ? value : shown)}</span>
    <span className="home-count-final">{format(value)}</span>
  </span>;
}
