import { useLayoutEffect, type RefObject } from 'react';

// Everything below the hero fades up gently the first time it scrolls into view.
const TARGETS = [
  ':scope > section:not(.home-hero):not(.home-pillars):not(.home-story):not(.home-project):not(.home-mapsection):not(.home-involve):not(.home-closing)',
  '.home-closing-inner > *',
  '.home-involve-head',
  '.home-involve-list > li',
  '.home-mapsection-card',
  '.home-mapsection-map',
  ':scope > .home-project',
  '.home-project-frame',
  '.home-project-copy > *',
  '.home-project-budget li',
  '.home-pillars-list > li',
  ':scope > .home-divider',
  '.home-story-copy',
  '.home-story-gallery > a',
].join(', ');
const STAGGER_MS = 110;

export function useScrollReveal(root: RefObject<HTMLElement | null>) {
  // Layout effect: elements are hidden before the first paint, so nothing flickers.
  useLayoutEffect(() => {
    const container = root.current;
    if (!container || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-revealed');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0, rootMargin: '0px 0px -10% 0px' });

    const tracked = new Set<HTMLElement>();
    const track = () => {
      container.querySelectorAll<HTMLElement>(TARGETS).forEach(element => {
        if (tracked.has(element)) return;
        tracked.add(element);
        element.dataset.reveal = '';
        // Stagger items in a row (pillar columns, photo frames).
        if (element.tagName !== 'SECTION') {
          const index = [...(element.parentElement?.children ?? [])].indexOf(element);
          element.style.setProperty('--reveal-delay', `${index * STAGGER_MS}ms`);
        }
        observer.observe(element);
      });
    };
    track();

    // Content loaded later from the API (e.g. the photo frames) gets the same animation.
    const mutations = new MutationObserver(track);
    mutations.observe(container, { childList: true, subtree: true });

    return () => {
      mutations.disconnect();
      observer.disconnect();
      tracked.forEach(element => {
        delete element.dataset.reveal;
        element.classList.remove('is-revealed');
      });
    };
  }, [root]);
}
