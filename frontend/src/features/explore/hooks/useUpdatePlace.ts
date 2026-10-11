import { useAuth0 } from "@auth0/auth0-react";
import { useMutation } from "@tanstack/react-query";
import type { UpdatePlaceRequest } from "../types";
import { updatePlace } from "../api/update-place";
import { queryClient } from "@/app/query-client";

export const useUpdatePlace = () => {
  const auth = useAuth0();

  return useMutation({
    mutationFn: ({ placeId, body }: { placeId: string; body: UpdatePlaceRequest }) =>
      updatePlace(auth, placeId, body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["places"] });
      // New coordinates make the backend recompute the routes of tours through this place
      queryClient.invalidateQueries({ queryKey: ["tours"] });
    },
  });
};
