import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getPlaces } from "../api/get-places";
import type { PlaceFilters } from "../types";

export const useGetPlaces = (filters?: PlaceFilters) => {
  return useQuery({
    queryKey: ["places", filters],
    queryFn: () => getPlaces(filters),
    // Keep showing the previous results while a new filter set loads.
    placeholderData: keepPreviousData,
    meta: {
      errorMessage: "Failed to load places",
    },
  });
};
