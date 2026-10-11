import { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import type { Feature, FeatureCollection } from "geojson"; // ships with maplibre-gl
import { usePlaceApiFilters } from "../../stores/usePlaceFiltersStore";
import { useGetPlaces } from "../../hooks/useGetPlaces";
import type { PlaceFilters } from "../../types";
import type { SidebarMode } from "../left-sidebar/LeftSidebar";
import { useGetTour } from "@/features/tours/hooks/useGetTour";
import { useTourEditorStore } from "@/features/tours/stores/useTourEditorStore";
import { useIsPickingOnMap, useMapPickStore } from "../../stores/useMapPickStore";
import { MousePointerClick } from "lucide-react";
import { Button } from "@/components/ui";

import * as maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url';
import { attachPinPreview, getPinPreview, setPinPreviewSelected } from "../../pinImages";
import { createPlaceMarkerElement } from "./placeMarker";

maplibregl.setWorkerUrl(workerUrl);

function setMarkerSelected(element: HTMLElement, selected: boolean) {
  element.classList.toggle("bg-brand/10", !selected);
  element.classList.toggle("text-brand", !selected);
  element.classList.toggle("bg-brand", selected);
  element.classList.toggle("text-white", selected);
  element.classList.toggle("z-1", selected);
  element.classList.toggle("shadow-md", selected);
  setPinPreviewSelected(element, selected);
}

// The stop number(s) of a place in the shown tour, as a badge on its pin.
function setMarkerStopBadge(element: HTMLElement, label: string | null) {
  let badge = element.querySelector<HTMLElement>("[data-stop-badge]");
  if (!label) {
    badge?.remove();
    return;
  }
  if (!badge) {
    badge = document.createElement("span");
    badge.dataset.stopBadge = "";
    badge.className =
      "pointer-events-none absolute -top-2 -right-2 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-white bg-brand px-1 text-[11px] font-semibold leading-none text-white";
    element.append(badge);
  }
  badge.textContent = label;
}

const TOUR_ROUTE_SOURCE = "tour-route";
const TOUR_DRAFT_SOURCE = "tour-draft";
const ROUTE_COLOR = "#2a4239"; // --color-brand
const EMPTY_COLLECTION: FeatureCollection = { type: "FeatureCollection", features: [] };
const NO_FILTERS: PlaceFilters = {};

const lineFeature = (coordinates: number[][]): Feature => ({
  type: "Feature",
  properties: {},
  geometry: { type: "LineString", coordinates },
});

function addTourLayers(map: maplibregl.Map) {
  map.addSource(TOUR_ROUTE_SOURCE, { type: "geojson", data: EMPTY_COLLECTION });
  map.addSource(TOUR_DRAFT_SOURCE, { type: "geojson", data: EMPTY_COLLECTION });

  const lineLayout = { "line-join": "round", "line-cap": "round" } as const;
  map.addLayer({
    id: "tour-route-casing",
    type: "line",
    source: TOUR_ROUTE_SOURCE,
    layout: lineLayout,
    paint: { "line-color": "#ffffff", "line-width": 9, "line-opacity": 0.9 },
  });
  map.addLayer({
    id: "tour-route-line",
    type: "line",
    source: TOUR_ROUTE_SOURCE,
    layout: lineLayout,
    paint: { "line-color": ROUTE_COLOR, "line-width": 5 },
  });
  // While editing: straight dashed lines between the stops, before the real route exists
  map.addLayer({
    id: "tour-draft-line",
    type: "line",
    source: TOUR_DRAFT_SOURCE,
    layout: lineLayout,
    paint: { "line-color": ROUTE_COLOR, "line-width": 3, "line-dasharray": [1, 2], "line-opacity": 0.7 },
  });
}

const maptilerKey = import.meta.env.VITE_MAPTILER_KEY;

interface IProps {
    mode: SidebarMode;
    selectedPlaceId: string | null;
    setSelectedPlaceId(id: string | null): void;
    selectedTourId: string | null;
}

export function PlacesMap({ mode, selectedPlaceId, setSelectedPlaceId, selectedTourId }: IProps) {
  const filters = usePlaceApiFilters();
  // Tours can stop at any place, so the place filters only apply in the places view
  const { data: places } = useGetPlaces(mode === "tours" ? NO_FILTERS : filters);
  const { data: selectedTour } = useGetTour(selectedTourId);
  const tourDraft = useTourEditorStore((state) => state.draft);
  const fittedRouteKeyRef = useRef<string | null>(null);
  const isPicking = useIsPickingOnMap();
  const cancelPicking = useMapPickStore((state) => state.cancel);
  const mapContainer = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const markersRef = useRef<Map<string, maplibregl.Marker>>(new Map());
  // What each marker was built from, so edited places get rebuilt
  const markerSignaturesRef = useRef<Map<string, string>>(new Map());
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

    map.once("load", () => {
      addTourLayers(map);
      setMapLoaded(true);
    });

    // MapLibre doesn't fire "click" after a drag/pan, and marker clicks stop propagation
    map.on("click", (e) => {
      // "Select on map" from the place dialogs takes the click's coordinates
      const { onPick, pick } = useMapPickStore.getState();
      if (onPick) {
        pick({ latitude: e.lngLat.lat, longitude: e.lngLat.lng });
        return;
      }
      setSelectedPlaceId(null);
    });

    map.on("error", (e) => {
      console.error("MapLibre error:", e.error);
    });

    return () => {
      markersRef.current.forEach((marker) => marker.remove());
      markersRef.current.clear();
      markerSignaturesRef.current.clear();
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
    const signatures = markerSignaturesRef.current;
    const placeIds = new Set(places.map((place) => place.id));

    markers.forEach((marker, id) => {
      if (!placeIds.has(id)) {
        marker.remove();
        markers.delete(id);
        signatures.delete(id);
      }
    });

    places.forEach((place) => {
      // Everything the marker shows: its position, icon, popup and preview
      const signature = [place.latitude, place.longitude, place.name, place.category].join("|");
      const existing = markers.get(place.id);
      if (existing && signatures.get(place.id) === signature) return;

      // The place was edited (e.g. new coordinates): rebuild its marker
      const previous = existing?.getLngLat();
      const moved =
        previous !== undefined &&
        (previous.lat !== place.latitude || previous.lng !== place.longitude);
      existing?.remove();

      const element = createPlaceMarkerElement(place);
      element.style.cursor = "pointer";

      element.addEventListener("click", (e) => {
        // While picking coordinates, let the click through to the map
        if (useMapPickStore.getState().onPick) return;
        e.stopPropagation();
        // While a tour is being edited, clicking a place appends it as the next stop
        const editor = useTourEditorStore.getState();
        if (editor.draft) {
          if (!editor.addStop(place.id)) toast.error("Locul este deja ultima oprire.");
          return;
        }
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
      signatures.set(place.id, signature);

      // Follow the selected place to its new position
      if (moved && selected) {
        map.easeTo({ center: [place.longitude, place.latitude], duration: 600 });
      }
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

  const placesById = useMemo(
    () => new Map((places ?? []).map((place) => [place.id, place])),
    [places],
  );
  // The stops currently shown: the draft being edited, else the selected tour
  const shownStopIds = tourDraft?.stopIds ?? selectedTour?.place_ids ?? null;

  // Effect 3: draw the saved route of the selected tour, or the draft's straight lines
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapLoaded) return;

    const routeSource = map.getSource<maplibregl.GeoJSONSource>(TOUR_ROUTE_SOURCE);
    const draftSource = map.getSource<maplibregl.GeoJSONSource>(TOUR_DRAFT_SOURCE);

    routeSource?.setData(
      selectedTour && !tourDraft
        ? lineFeature(selectedTour.route.geometry.coordinates)
        : EMPTY_COLLECTION,
    );

    const draftCoordinates = (tourDraft?.stopIds ?? [])
      .map((id) => placesById.get(id))
      .filter((place) => place !== undefined)
      .map((place) => [place.longitude, place.latitude]);
    draftSource?.setData(
      draftCoordinates.length >= 2 ? lineFeature(draftCoordinates) : EMPTY_COLLECTION,
    );
  }, [mapLoaded, selectedTour, tourDraft, placesById]);

  // Effect 4: fit the map to a newly shown route (once per tour + route version)
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapLoaded) return;
    if (!selectedTour || tourDraft) {
      fittedRouteKeyRef.current = null;
      return;
    }

    const key = `${selectedTour.id}:${selectedTour.route.computed_at}`;
    if (fittedRouteKeyRef.current === key) return;
    fittedRouteKeyRef.current = key;

    const coordinates = selectedTour.route.geometry.coordinates;
    if (coordinates.length === 0) return;
    const bounds = coordinates.reduce(
      (acc, coordinate) => acc.extend(coordinate),
      new maplibregl.LngLatBounds(coordinates[0], coordinates[0]),
    );

    // The right sidebar may have just opened and shrunk the map; wait for that
    const timeout = setTimeout(() => {
      map.resize();
      map.fitBounds(bounds, { padding: 60, maxZoom: 16, duration: 800 });
    }, 50);
    return () => clearTimeout(timeout);
  }, [mapLoaded, selectedTour, tourDraft]);

  // Effect 5: number the stops on their pins, and fade the other pins while a tour is shown
  useEffect(() => {
    const stopNumbers = new Map<string, number[]>();
    shownStopIds?.forEach((id, index) => {
      stopNumbers.set(id, [...(stopNumbers.get(id) ?? []), index + 1]);
    });
    const fadeOthers = !!selectedTour && !tourDraft;

    markersRef.current.forEach((marker, placeId) => {
      const element = marker.getElement();
      setMarkerStopBadge(element, stopNumbers.get(placeId)?.join(", ") ?? null);
      // `filter`, since MapLibre manages the marker's own `opacity`
      element.style.filter =
        fadeOthers && !stopNumbers.has(placeId) ? "grayscale(1) opacity(0.45)" : "";
    });
  }, [shownStopIds, selectedTour, tourDraft, places, mapLoaded]);

  // Effect 6: crosshair cursor and Esc to cancel while picking coordinates
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !isPicking) return;

    const canvas = map.getCanvas();
    canvas.style.cursor = "crosshair";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") cancelPicking();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      canvas.style.cursor = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isPicking, cancelPicking]);

  return (
    <div className="relative h-full w-full">
      <div ref={mapContainer} className="h-full w-full" />
      {isPicking && (
        <div className="absolute top-4 left-1/2 z-10 flex -translate-x-1/2 items-center gap-3 rounded-lg border bg-background/95 px-4 py-2 text-sm shadow-md backdrop-blur">
          <MousePointerClick className="h-4 w-4 shrink-0 text-brand" />
          <span>Apasă pe hartă pentru a selecta coordonatele.</span>
          <Button variant="outline" size="sm" className="cursor-pointer" onClick={cancelPicking}>
            Anulează
          </Button>
        </div>
      )}
    </div>
  );
}
