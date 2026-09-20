import { useQuery } from "@tanstack/react-query";
import { useAuth0 } from "@auth0/auth0-react";
import { getPlaces } from "../api/get-places";
import type { PlaceFilters } from "../types";

export const useGetPlaces = (filters?: PlaceFilters) => {
  const auth = useAuth0();

  return useQuery({
    queryKey: ["places", filters],
    queryFn: () => getPlaces(auth, filters),
    meta: {
      errorMessage: "Failed to load places",
    },
  });
};
