import { useAuth0 } from "@auth0/auth0-react";
import { useMutation } from "@tanstack/react-query";
import type { CreateTourRequest } from "../types";
import { createTour } from "../api/create-tour";
import { queryClient } from "@/app/query-client";

export const useCreateTour = () => {
  const auth = useAuth0();

  return useMutation({
    mutationFn: (body: CreateTourRequest) => createTour(auth, body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tours"] });
    },
  });
};
