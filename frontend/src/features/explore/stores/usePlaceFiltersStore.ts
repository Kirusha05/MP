import { useMemo } from "react";
import { create } from "zustand";
import type { PlaceFilters } from "../types";

// Applied filters, kept as the raw input strings. Empty string = filter not set.
export interface AppliedFilters {
  name: string;
  address: string;
  yearFrom: string;
  yearTo: string;
}

export const EMPTY_FILTERS: AppliedFilters = {
  name: "",
  address: "",
  yearFrom: "",
  yearTo: "",
};

interface PlaceFiltersState {
  filters: AppliedFilters;
  setFilters(filters: AppliedFilters): void;
  resetFilters(): void;
}

export const usePlaceFiltersStore = create<PlaceFiltersState>((set) => ({
  filters: EMPTY_FILTERS,
  setFilters: (filters) => set({ filters }),
  resetFilters: () => set({ filters: EMPTY_FILTERS }),
}));

export const countActiveFilters = (filters: AppliedFilters) =>
  Object.values(filters).filter((value) => value.trim() !== "").length;

// The filters in the shape the API expects. Shared by the list and the map.
export const usePlaceApiFilters = (): PlaceFilters => {
  const filters = usePlaceFiltersStore((state) => state.filters);

  return useMemo(() => {
    const result: PlaceFilters = {};
    if (filters.name.trim()) result.name = filters.name.trim();
    if (filters.address.trim()) result.address = filters.address.trim();
    if (filters.yearFrom.trim()) result.yearFrom = Number(filters.yearFrom);
    if (filters.yearTo.trim()) result.yearTo = Number(filters.yearTo);
    return result;
  }, [filters]);
};
