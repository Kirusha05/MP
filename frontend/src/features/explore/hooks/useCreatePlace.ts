import { useAuth0 } from "@auth0/auth0-react";
import { useMutation } from "@tanstack/react-query";
import type { CreatePlaceRequest } from "../types";
import { createPlace } from "../api/create-place";
import { queryClient } from "@/app/query-client";

export const useCreatePlace = () => {
  const auth = useAuth0();

  return useMutation({
    mutationFn: (body: CreatePlaceRequest) => createPlace(auth, body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["places"] });
    },
  });
};
