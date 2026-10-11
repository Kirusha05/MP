import { create } from "zustand";
import type { Tour } from "../types";

// The tour an admin is creating or editing. While a draft is open, clicking a place
// on the map appends it as the next stop.
export interface TourDraft {
  tourId: string | null; // null = new tour
  name: string;
  description: string;
  durationMinutes: string; // raw input; empty = not set
  stopIds: string[]; // ordered place ids
}

type DraftField = "name" | "description" | "durationMinutes";

interface TourEditorState {
  draft: TourDraft | null;
  startNew(): void;
  startEdit(tour: Tour): void;
  close(): void;
  setField(field: DraftField, value: string): void;
  // Returns false when the place is already the last stop (A → A isn't a route).
  addStop(placeId: string): boolean;
  removeStop(index: number): void;
  moveStop(index: number, offset: -1 | 1): void;
}

export const useTourEditorStore = create<TourEditorState>((set, get) => ({
  draft: null,
  startNew: () =>
    set({
      draft: { tourId: null, name: "", description: "", durationMinutes: "", stopIds: [] },
    }),
  startEdit: (tour) =>
    set({
      draft: {
        tourId: tour.id,
        name: tour.name,
        description: tour.description,
        durationMinutes: tour.duration_minutes ? String(tour.duration_minutes) : "",
        stopIds: [...tour.place_ids],
      },
    }),
  close: () => set({ draft: null }),
  setField: (field, value) =>
    set((state) => (state.draft ? { draft: { ...state.draft, [field]: value } } : state)),
  addStop: (placeId) => {
    const draft = get().draft;
    if (!draft || draft.stopIds.at(-1) === placeId) return false;
    set({ draft: { ...draft, stopIds: [...draft.stopIds, placeId] } });
    return true;
  },
  removeStop: (index) =>
    set((state) =>
      state.draft
        ? { draft: { ...state.draft, stopIds: state.draft.stopIds.filter((_, i) => i !== index) } }
        : state,
    ),
  moveStop: (index, offset) =>
    set((state) => {
      if (!state.draft) return state;
      const target = index + offset;
      const stopIds = [...state.draft.stopIds];
      if (target < 0 || target >= stopIds.length) return state;
      [stopIds[index], stopIds[target]] = [stopIds[target], stopIds[index]];
      return { draft: { ...state.draft, stopIds } };
    }),
}));

// Places that appear back to back can't be routed; flag them so the editor can warn.
export const hasConsecutiveDuplicates = (stopIds: string[]) =>
  stopIds.some((id, i) => i > 0 && stopIds[i - 1] === id);
