import { useEffect, useRef, useState } from "react";
import { usePlaceApiFilters } from "../../stores/usePlaceFiltersStore";
import { renderToStaticMarkup } from "react-dom/server";
import { useGetPlaces } from "../../hooks/useGetPlaces";
import type { Place } from "../../types";

import * as maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url';
import { getCategoryIcon } from "../../utils";
import { attachPinPreview, getPinPreview, setPinPreviewSelected } from "../../pinImages";

maplibregl.setWorkerUrl(workerUrl);

const MARKER_BASE_CLASS =
  "flex h-10 w-10 items-center justify-center rounded-full backdrop-blur-lg border border-brand shadow-md";

function setMarkerSelected(element: HTMLElement, selected: boolean) {
  element.classList.toggle("bg-brand/10", !selected);
  element.classList.toggle("text-brand", !selected);
  element.classList.toggle("bg-brand", selected);
  element.classList.toggle("text-white", selected);
  element.classList.toggle("z-1", selected);
  element.classList.toggle("shadow-md", selected);
  setPinPreviewSelected(element, selected);
}

// Build each marker's inner HTML once, statically — no createRoot needed.
function markerElementFor(place: Place): HTMLDivElement {
  const Icon = getCategoryIcon(place.category); // fallback so unknown categories never crash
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
  const filters = usePlaceApiFilters();
  const { data: places } = useGetPlaces(filters);
  const mapContainer = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const markersRef = useRef<Map<string, maplibregl.Marker>>(new Map());
  const [mapLoaded, setMapLoaded] = useState(false);
  const selectedPlaceIdRef = useRef(selectedPlaceId);
  selectedPlaceIdRef.current = selectedPlaceId;
  const prevSelectedPlaceIdRef = useRef<string | null>(null);

  // Effect 1: create the map ONCE, so filter changes don't reset the view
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

    map.once("load", () => setMapLoaded(true));

    // MapLibre doesn't fire "click" after a drag/pan, and marker clicks stop propagation
    map.on("click", () => {
      setSelectedPlaceId(null);
    });

    map.on("error", (e) => {
      console.error("MapLibre error:", e.error);
    });

    return () => {
      markersRef.current.forEach((marker) => marker.remove());
      markersRef.current.clear();
      map.remove();
      mapRef.current = null;
      setMapLoaded(false);
    };
  }, []);

  // Effect 1b: sync markers with the (filtered) places
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapLoaded || !places) return;

    const markers = markersRef.current;
    const placeIds = new Set(places.map((place) => place.id));

    markers.forEach((marker, id) => {
      if (!placeIds.has(id)) {
        marker.remove();
        markers.delete(id);
      }
    });

    places.forEach((place) => {
      if (markers.has(place.id)) return;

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

      const preview = getPinPreview(place);
      if (preview) {
        // Hide the name popup while the card / illustration already shows the name
        let popupHidden = false;
        const applyPopupVisibility = () =>
          popup.getElement()?.style.setProperty("visibility", popupHidden ? "hidden" : "");
        popup.on("open", applyPopupVisibility);
        attachPinPreview(map, element, place, preview, {
          onOverlayChange(covering) {
            popupHidden = covering;
            applyPopupVisibility();
          },
        });
      }

      const marker = new maplibregl.Marker({ element })
        .setLngLat([place.longitude, place.latitude])
        .setPopup(popup)
        .addTo(map);

      const selected = place.id === selectedPlaceIdRef.current;
      setMarkerSelected(element, selected);
      if (selected) marker.togglePopup();

      markers.set(place.id, marker);
    });
  }, [places, mapLoaded]);

  // Effect 2: update marker styling/popups when selection changes
  useEffect(() => {
    const hadSelection = prevSelectedPlaceIdRef.current !== null;
    prevSelectedPlaceIdRef.current = selectedPlaceId;

    let easeTimeout: ReturnType<typeof setTimeout> | undefined;
    const selectedMarker = selectedPlaceId
      ? markersRef.current.get(selectedPlaceId)
      : undefined;
    const map = mapRef.current;
    if (selectedMarker && map) {
      // Re-center on the selected place, zooming in only if we're zoomed far out.
      const easeToSelected = () => {
        map.resize(); // pick up the new size if the right sidebar just opened
        map.easeTo({
          center: selectedMarker.getLngLat(),
          zoom: Math.max(map.getZoom(), 14),
          duration: 600,
        });
      };

      if (hadSelection) {
        easeToSelected();
      } else {
        // The right sidebar is about to mount and shrink the map; wait for that
        // so the centering is computed against the final map size.
        easeTimeout = setTimeout(easeToSelected, 50);
      }
    }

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

    return () => clearTimeout(easeTimeout);
  }, [selectedPlaceId]);

  return <div ref={mapContainer} className="h-full w-full" />;
}
