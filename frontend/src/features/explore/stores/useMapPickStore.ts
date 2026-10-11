import { create } from "zustand";

export interface PickedCoordinates {
  latitude: number;
  longitude: number;
}

// "Select on map" mode: while `onPick` is set, the place dialogs hide themselves and the
// next click on the map reports its coordinates instead of (de)selecting places.
interface MapPickState {
  onPick: ((coordinates: PickedCoordinates) => void) | null;
  start(onPick: (coordinates: PickedCoordinates) => void): void;
  pick(coordinates: PickedCoordinates): void;
  cancel(): void;
}

export const useMapPickStore = create<MapPickState>((set, get) => ({
  onPick: null,
  start: (onPick) => set({ onPick }),
  pick: (coordinates) => {
    const { onPick } = get();
    set({ onPick: null });
    onPick?.(coordinates);
  },
  cancel: () => set({ onPick: null }),
}));

export const useIsPickingOnMap = () => useMapPickStore((state) => state.onPick !== null);
