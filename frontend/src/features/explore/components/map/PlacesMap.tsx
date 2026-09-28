import { useEffect, useRef } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
    Landmark,
    Building2,
    Wrench,
    GraduationCap,
    type LucideIcon,
} from "lucide-react";

import { useGetPlaces } from "../../hooks/useGetPlaces";
import type { Place } from "../../types";

import * as maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url';

maplibregl.setWorkerUrl(workerUrl);

type PlaceCategory = "muzeu" | "bank" | "repair" | "school" | "conac";

const categoryIcons: Record<PlaceCategory, LucideIcon> = {
  muzeu: Landmark,
  bank: Building2,
  repair: Wrench,
  school: GraduationCap,
  conac: Building2
};

const MARKER_BASE_CLASS =
  "flex h-10 w-10 items-center justify-center rounded-full backdrop-blur-lg border border-brand shadow-md";

function setMarkerSelected(element: HTMLElement, selected: boolean) {
  element.classList.toggle("bg-brand/10", !selected);
  element.classList.toggle("text-brand", !selected);
  element.classList.toggle("bg-brand", selected);
  element.classList.toggle("text-white", selected);
  element.classList.toggle("z-1", selected);
  element.classList.toggle("shadow-md", selected);
}

// Build each marker's inner HTML once, statically — no createRoot needed.
function markerElementFor(place: Place): HTMLDivElement {
  const Icon = categoryIcons[place.category as PlaceCategory] ?? Building2; // fallback so unknown categories never crash
  const iconSvg = renderToStaticMarkup(<Icon className="h-5 w-5" />);

  const element = document.createElement("div");
  element.className = `${MARKER_BASE_CLASS} bg-brand/10 text-brand`;
  element.title = place.name;
  element.innerHTML = iconSvg;
  return element;
}

const maptilerKey = import.meta.env.VITE_MAPTILER_KEY;

interface IProps {
    selectedPlaceId: string | null;
    setSelectedPlaceId(id: string | null): void;
}

export function PlacesMap({ selectedPlaceId, setSelectedPlaceId }: IProps) {
  const { data: places } = useGetPlaces();
  const mapContainer = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const markersRef = useRef<Map<string, maplibregl.Marker>>(new Map());
  const selectedPlaceIdRef = useRef(selectedPlaceId);
  selectedPlaceIdRef.current = selectedPlaceId;

  // Effect 1: create the map + markers ONCE (when places load)
  useEffect(() => {
    if (!mapContainer.current) return;

    if (!maptilerKey) {
      console.error(
        "VITE_MAPTILER_KEY is not set — map style will fail to load.",
      );
      return;
    }

    const map = new maplibregl.Map({
      container: mapContainer.current,
      style: `https://api.maptiler.com/maps/streets-v2/style.json?key=${maptilerKey}`,
      center: [28.8358, 47.0205],
      zoom: 13,
    });
    mapRef.current = map;

    if (places) {
      map.once("load", () => {
        places.forEach((place) => {
          const element = markerElementFor(place);
          element.style.cursor = "pointer";

          element.addEventListener("click", (e) => {
            e.stopPropagation();
            setSelectedPlaceId(place.id);
          });

          const popup = new maplibregl.Popup({
            offset: 25,
            closeButton: false,
            closeOnClick: false,
            maxWidth: "none",
            className: "place-popup",
          }).setHTML(`<span class="place-popup__label">${place.name}</span>`);

          const marker = new maplibregl.Marker({ element })
            .setLngLat([place.longitude, place.latitude])
            .setPopup(popup)
            .addTo(map);

          const selected = place.id === selectedPlaceIdRef.current;
          setMarkerSelected(element, selected);
          if (selected) marker.togglePopup();

          markersRef.current.set(place.id, marker);
        });
      });
    }

    map.on("error", (e) => {
      console.error("MapLibre error:", e.error);
    });

    return () => {
      markersRef.current.forEach((marker) => marker.remove());
      markersRef.current.clear();
      map.remove();
      mapRef.current = null;
    };
  }, [places]);

  // Effect 2: update marker styling/popups when selection changes
  useEffect(() => {
    markersRef.current.forEach((marker, placeId) => {
      const selected = placeId === selectedPlaceId;
      setMarkerSelected(marker.getElement(), selected);

      const popup = marker.getPopup();
      if (selected) {
        if (!popup?.isOpen()) marker.togglePopup();
      } else if (popup?.isOpen()) {
        marker.togglePopup();
      }
    });
  }, [selectedPlaceId]);

  return <div ref={mapContainer} className="h-full w-full" />;
}
