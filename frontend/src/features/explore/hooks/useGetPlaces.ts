import { useQuery } from "@tanstack/react-query";
import { getPlaces } from "../api/get-places";
import type { PlaceFilters } from "../types";

export const useGetPlaces = (filters?: PlaceFilters) => {
  return useQuery({
    queryKey: ["places", filters],
    queryFn: () => getPlaces(filters),
    meta: {
      errorMessage: "Failed to load places",
    },
  });
};
