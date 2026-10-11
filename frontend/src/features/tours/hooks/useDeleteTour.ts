import { useAuth0 } from "@auth0/auth0-react";
import { useMutation } from "@tanstack/react-query";
import { deleteTour } from "../api/delete-tour";
import { queryClient } from "@/app/query-client";

export const useDeleteTour = () => {
  const auth = useAuth0();

  return useMutation({
    mutationFn: (tourId: string) => deleteTour(auth, tourId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tours"] });
    },
  });
};
