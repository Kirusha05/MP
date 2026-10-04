import { useAuth0 } from "@auth0/auth0-react";
import { useMutation } from "@tanstack/react-query";
import { createDonation } from "../api/create-donation";
import type { CreateDonationRequest } from "../types";

export const useCreateDonation = (projectId: string) => {
  const auth = useAuth0();

  return useMutation({
    mutationFn: (body: CreateDonationRequest) =>
      createDonation(auth, projectId, body),
  });
};
