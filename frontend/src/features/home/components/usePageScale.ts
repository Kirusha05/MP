import { useEffect } from 'react';

// The home page is designed for a 1440px wide window. On desktop, the page content
// is scaled to the window width, so it keeps the same proportions whatever the
// screen size or browser zoom. Below MIN_WIDTH the regular responsive layout takes
// over. The header is kept out of the scaling, so it looks the same on every page.
const DESIGN_WIDTH = 1440;
const MIN_WIDTH = 1280;
const MAX_SCALE = 2.5;

export function usePageScale() {
  useEffect(() => {
    const root = document.documentElement;
    const apply = () => {
      const width = window.innerWidth;
      const scale = width >= MIN_WIDTH ? Math.min(MAX_SCALE, width / DESIGN_WIDTH) : 1;
      root.style.zoom = scale === 1 ? '' : String(scale);
      root.style.setProperty('--page-zoom', String(scale));
      // One physical screen pixel, in CSS px of the (scaled) page: for hairlines that
      // must never fall between two pixels (Windows display scaling included).
      root.style.setProperty('--hairline', `${1 / (scale * window.devicePixelRatio)}px`);
      const header = document.querySelector<HTMLElement>('.app-navbar');
      if (header) header.style.zoom = scale === 1 ? '' : String(1 / scale);
    };
    apply();
    window.addEventListener('resize', apply);
    return () => {
      window.removeEventListener('resize', apply);
      root.style.zoom = '';
      root.style.removeProperty('--page-zoom');
      root.style.removeProperty('--hairline');
      const header = document.querySelector<HTMLElement>('.app-navbar');
      if (header) header.style.zoom = '';
    };
  }, []);
}
