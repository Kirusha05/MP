import type * as maplibregl from "maplibre-gl";
import casaHerta from "@/assets/casa-herta.webp";
import type { Place } from "./types";
import "./pinPreview.css";

interface PinPreview {
  src: string;
  // Centre of the building footprint on the map (OpenStreetMap), [lng, lat].
  center: [number, number];
  // Real-world width the illustration covers when zoomed in.
  widthMeters: number;
}

// Building illustrations, keyed by a normalized fragment of the place name
// (lowercase, no diacritics).
// To add a building: put the image in src/assets, import it and add an entry here.
const PIN_PREVIEWS: Record<string, PinPreview> = {
  herta: { src: casaHerta, center: [28.825675, 47.028699], widthMeters: 50 },
};

// From this zoom on, the illustration stands on the footprint instead of the pin.
const ILLUSTRATION_MIN_ZOOM = 17;
const ILLUSTRATION_MAX_WIDTH_PX = 300;
// Short delay so sweeping the cursor across pins doesn't flash cards.
const HOVER_DELAY_MS = 80;

function normalizeName(name: string): string {
  return name
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim();
}

export function getPinPreview(place: Pick<Place, "name">): PinPreview | undefined {
  const name = normalizeName(place.name);
  return Object.entries(PIN_PREVIEWS).find(([key]) => name.includes(key))?.[1];
}

function metersPerPixel(map: maplibregl.Map, lat: number): number {
  return (40075016.686 * Math.cos((lat * Math.PI) / 180)) / (512 * 2 ** map.getZoom());
}

function createElement<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className: string,
  text?: string,
): HTMLElementTagNameMap[K] {
  const element = document.createElement(tag);
  element.className = className;
  if (text) element.textContent = text;
  return element;
}

function createImage(src: string, className: string): HTMLImageElement {
  const img = createElement("img", className);
  img.src = src;
  img.alt = "";
  img.draggable = false;
  return img;
}

interface PinPreviewOptions {
  // Called when the preview covers the spot where the pin's own popup would be.
  onOverlayChange?(covering: boolean): void;
}

const controllers = new WeakMap<HTMLElement, { setSelected(selected: boolean): void }>();

export function setPinPreviewSelected(pin: HTMLElement, selected: boolean) {
  controllers.get(pin)?.setSelected(selected);
}

// Zoomed out: hovering the pin shows a card with the illustration above it.
// Zoomed in: the illustration replaces the pin and stands on the building footprint.
// Everything is a child of the pin element, so it is removed together with the marker.
export function attachPinPreview(
  map: maplibregl.Map,
  pin: HTMLElement,
  place: Place,
  preview: PinPreview,
  options: PinPreviewOptions = {},
) {
  pin.classList.add("pin-preview-host");
  pin.removeAttribute("title"); // the card / label already show the name

  const card = createElement("div", "pin-card");
  const media = createElement("div", "pin-card__media");
  media.append(createImage(preview.src, "pin-card__img"));
  const body = createElement("div", "pin-card__body");
  const category = place.category
    ? place.category.charAt(0).toUpperCase() + place.category.slice(1)
    : "";
  const meta = [place.yearBuilt, category].filter(Boolean).join(" | ");
  body.append(
    createElement("strong", "pin-card__title", place.name),
    createElement("span", "pin-card__meta", meta),
  );
  card.append(media, body);

  const scene = createElement("div", "pin-scene");
  scene.append(
    createElement("div", "pin-scene__shadow"),
    createImage(preview.src, "pin-scene__img"),
    createElement("span", "pin-scene__label", place.name),
  );

  pin.append(card, scene);

  let hovered = false;
  let selected = false;
  let zoomedIn = false;
  let mounted = false;
  let hoverTimer: ReturnType<typeof setTimeout> | undefined;

  const render = () => {
    pin.classList.toggle("pin-preview-host--zoomed", zoomedIn);
    card.classList.toggle("is-visible", hovered && !zoomedIn);
    scene.classList.toggle("is-visible", zoomedIn);
    scene.classList.toggle("is-active", zoomedIn && (hovered || selected));
    options.onOverlayChange?.(zoomedIn || hovered);
  };

  const layout = () => {
    if (!pin.isConnected) {
      if (mounted) map.off("move", layout); // marker was removed
      return;
    }
    mounted = true;

    const shouldZoomIn = map.getZoom() >= ILLUSTRATION_MIN_ZOOM;
    if (shouldZoomIn !== zoomedIn) {
      zoomedIn = shouldZoomIn;
      render();
    }
    if (!zoomedIn) return;

    const [lng, lat] = preview.center;
    const width = Math.min(
      ILLUSTRATION_MAX_WIDTH_PX,
      preview.widthMeters / metersPerPixel(map, lat),
    );
    const from = map.project([place.longitude, place.latitude]);
    const to = map.project([lng, lat]);
    scene.style.setProperty("--pin-scene-width", `${width}px`);
    scene.style.transform = `translate(${to.x - from.x}px, ${to.y - from.y}px)`;
  };

  map.on("move", layout);
  requestAnimationFrame(layout);

  pin.addEventListener("mouseenter", () => {
    clearTimeout(hoverTimer);
    hoverTimer = setTimeout(() => {
      // Not enough room above the pin -> open the card below it.
      const spaceAbove =
        pin.getBoundingClientRect().top - map.getContainer().getBoundingClientRect().top;
      card.classList.toggle("pin-card--below", spaceAbove < card.offsetHeight + 24);
      hovered = true;
      render();
    }, HOVER_DELAY_MS);
  });
  pin.addEventListener("mouseleave", () => {
    clearTimeout(hoverTimer);
    hovered = false;
    render();
  });

  controllers.set(pin, {
    setSelected(value) {
      selected = value;
      render();
    },
  });
}
