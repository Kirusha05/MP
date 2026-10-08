import { useEffect, useRef, useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import * as maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url';
import { attachPinPreview, getPinPreview } from '@/features/explore/pinImages';
import { createPlaceMarkerElement } from '@/features/explore/components/map/placeMarker';
import type { Place } from '@/features/explore/types';

maplibregl.setWorkerUrl(workerUrl);

const maptilerKey = import.meta.env.VITE_MAPTILER_KEY;

// The heritage map on the home page: every building as a round category pin, its name on hover
// (or the illustrated card for buildings that have one); a click opens the full map.
interface IProps {
  places: Place[];
  // Space on the left covered by something on top of the map (the text card), in px,
  // so the buildings are framed in the visible part.
  getLeftInset?: () => number;
}

export default function HeritageMap({ places, getLeftInset }: IProps) {
  const container = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const [failed, setFailed] = useState(!maptilerKey);

  useEffect(() => {
    if (!container.current || !maptilerKey) return;
    const located = places.filter(place => Number.isFinite(place.latitude) && Number.isFinite(place.longitude));

    const map = new maplibregl.Map({
      container: container.current,
      style: `https://api.maptiler.com/maps/streets-v2/style.json?key=${maptilerKey}`,
      center: [28.8358, 47.0205],
      zoom: 13.5,
      // The mouse wheel zooms the map while the cursor is over it (the page does not scroll then)
      scrollZoom: true,
      attributionControl: { compact: true },
    });
    map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right');
    map.on('error', event => {
      if (!map.isStyleLoaded()) setFailed(true);
      console.error('MapLibre error:', event.error);
    });

    // Frame all the buildings; done once the map has loaded and has its final size
    if (located.length > 1) {
      const bounds = new maplibregl.LngLatBounds();
      located.forEach(place => bounds.extend([place.longitude, place.latitude]));
      map.once('load', () => {
        map.resize();
        const left = (getLeftInset?.() ?? 0) + 60;
        map.fitBounds(bounds, { padding: { top: 70, bottom: 70, right: 80, left }, maxZoom: 15.5, duration: 0 });
      });
    }

    const markers = located.map(place => {
      // Same round pin with the category icon as on the Explore map
      const pin = createPlaceMarkerElement(place);
      pin.removeAttribute('title'); // the hover label already shows the name
      pin.classList.add('home-heritage-pin');
      pin.setAttribute('role', 'link');
      pin.setAttribute('aria-label', `${place.name}, deschide harta completă`);
      pin.addEventListener('click', () => navigate({ to: '/explore' }));

      const marker = new maplibregl.Marker({ element: pin }).setLngLat([place.longitude, place.latitude]);
      const preview = getPinPreview(place);
      if (preview) {
        attachPinPreview(map, pin, place, preview);
      } else {
        // Name (and year) in a small label while hovering
        const popup = new maplibregl.Popup({ offset: 26, closeButton: false, closeOnClick: false, className: 'home-heritage-popup' })
          .setHTML(`<strong></strong>${place.yearBuilt > 0 ? `<span>${place.yearBuilt}</span>` : ''}`);
        pin.addEventListener('mouseenter', () => {
          popup.setLngLat([place.longitude, place.latitude]).addTo(map);
          const title = popup.getElement()?.querySelector('strong');
          if (title) title.textContent = place.name;
        });
        pin.addEventListener('mouseleave', () => popup.remove());
      }
      return marker.addTo(map);
    });

    return () => {
      markers.forEach(marker => marker.remove());
      map.remove();
    };
  }, [places, navigate, getLeftInset]);

  return <div className="home-heritage-map">
    <div ref={container} className="home-heritage-map-canvas" role="region" aria-label="Harta clădirilor de patrimoniu din Chișinău" />
    {failed && <p className="home-heritage-map-error">Harta nu se poate încărca momentan.</p>}
  </div>;
}
