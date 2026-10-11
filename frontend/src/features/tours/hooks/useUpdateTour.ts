import { useAuth0 } from "@auth0/auth0-react";
import { useMutation } from "@tanstack/react-query";
import type { UpdateTourRequest } from "../types";
import { updateTour } from "../api/update-tour";
import { queryClient } from "@/app/query-client";

export const useUpdateTour = () => {
  const auth = useAuth0();

  return useMutation({
    mutationFn: ({ tourId, body }: { tourId: string; body: UpdateTourRequest }) =>
      updateTour(auth, tourId, body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tours"] });
    },
  });
};
