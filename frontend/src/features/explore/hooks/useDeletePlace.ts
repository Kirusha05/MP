import { useAuth0 } from "@auth0/auth0-react";
import { useMutation } from "@tanstack/react-query";
import { deletePlace } from "../api/delete-place";
import { queryClient } from "@/app/query-client";

export const useDeletePlace = () => {
  const auth = useAuth0();

  return useMutation({
    mutationFn: (placeId: string) => deletePlace(auth, placeId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["places"] });
    },
  });
};
