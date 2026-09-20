import { useQuery } from "@tanstack/react-query";
import { useAuth0 } from "@auth0/auth0-react";
import { getPlace } from "../api/get-place";

export const useGetPlace = (placeId: string) => {
  const auth = useAuth0();

  return useQuery({
    queryKey: ["places", placeId],
    queryFn: () => getPlace(auth, placeId),
    staleTime: 0,
    meta: {
      errorMessage: "Failed to load place",
    },
  });
};
