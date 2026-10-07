import { useEffect, useRef, useState } from 'react';
import * as maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url';
import { useGetPlaces } from '@/features/explore/hooks/useGetPlaces';
import { attachPinPreview, getPinPreview } from '@/features/explore/pinImages';

maplibregl.setWorkerUrl(workerUrl);

export default function HomeMap() {
  const container = useRef<HTMLDivElement>(null);
  const { data: places, isError, isPending } = useGetPlaces();
  const [failed, setFailed] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const key = import.meta.env.VITE_MAPTILER_KEY;
  useEffect(() => {
    if (!container.current || !key) return;
    let map: maplibregl.Map;
    try {
      map = new maplibregl.Map({ container: container.current, style: `https://api.maptiler.com/maps/streets-v2/style.json?key=${key}`, center: [28.8358, 47.0205], zoom: 13, scrollZoom: false });
    } catch {
      const frame = requestAnimationFrame(() => setFailed(true));
      return () => cancelAnimationFrame(frame);
    }
    map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right');
    map.on('error', () => setFailed(true));
    map.on('load', () => setFailed(false));
    const markers = (places ?? []).filter(p => Number.isFinite(p.latitude) && Number.isFinite(p.longitude)).map(place => {
      const button = document.createElement('button');
      button.type = 'button'; button.className = 'home-map-pin'; button.textContent = '●'; button.setAttribute('aria-label', `Selectează ${place.name}`);
      const preview = getPinPreview(place);
      if (preview) attachPinPreview(map, button, place, preview);
      button.addEventListener('click', () => setSelected(place.id));
      return new maplibregl.Marker({ element: button }).setLngLat([place.longitude, place.latitude]).addTo(map);
    });
    return () => { markers.forEach(marker => marker.remove()); map.remove(); };
  }, [places, key]);
  const place = places?.find(p => p.id === selected);
  return <div className="home-map-wrap">
    <div ref={container} className="home-map" role="region" aria-label="Hartă interactivă a centrului Chișinăului" />
    {(!key || failed) && <div className="home-map-unavailable"><strong>Harta nu se poate încărca momentan.</strong><span>Poți consulta clădirile prezentate mai sus.</span></div>}
    <div className="home-map-caption" aria-live="polite">{place ? <><strong>{place.name}</strong><span>{place.address}</span><button onClick={() => setSelected(null)}>Închide selecția</button></> : <><strong>Chișinău · Centrul Vechi</strong><span>{isError ? 'Lista clădirilor este temporar indisponibilă.' : isPending ? 'Se încarcă locurile…' : places?.length ? 'Selectează un marcaj. Folosește + și − pentru zoom.' : 'Nu sunt încă locuri publicate pe hartă.'}</span></>}</div>
  </div>;
}
