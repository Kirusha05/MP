import { renderToStaticMarkup } from "react-dom/server";
import { getCategoryIcon } from "../../utils";
import type { Place } from "../../types";

export const MARKER_BASE_CLASS =
  "flex h-10 w-10 items-center justify-center rounded-full backdrop-blur-lg border border-brand shadow-md";

// The round map pin with the building's category icon, shared by the Explore map and the
// home page map. Built once as static markup, no React root needed.
export function createPlaceMarkerElement(place: Place): HTMLDivElement {
  const Icon = getCategoryIcon(place.category); // fallback so unknown categories never crash
  const iconSvg = renderToStaticMarkup(<Icon className="h-5 w-5" />);

  const element = document.createElement("div");
  element.className = `${MARKER_BASE_CLASS} bg-brand/10 text-brand`;
  element.title = place.name;
  element.innerHTML = iconSvg;
  return element;
}
