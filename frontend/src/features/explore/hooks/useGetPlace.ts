import { useQuery } from "@tanstack/react-query";
import { getPlace } from "../api/get-place";

export const useGetPlace = (placeId: string) => {
  return useQuery({
    queryKey: ["places", placeId],
    queryFn: () => getPlace(placeId),
    staleTime: 0,
    meta: {
      errorMessage: "Failed to load place",
    },
  });
};
