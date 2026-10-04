import { useAuth0 } from "@auth0/auth0-react";
import { useMutation } from "@tanstack/react-query";
import { queryClient } from "@/app/query-client";
import { payDonation } from "../api/pay-donation";
import type { PayDonationRequest } from "../types";

export const usePayDonation = (projectId: string) => {
  const auth = useAuth0();

  return useMutation({
    mutationFn: ({
      donationId,
      body,
    }: {
      donationId: string;
      body: PayDonationRequest;
    }) => payDonation(auth, projectId, donationId, body),
    onSuccess: () => {
      // Totals on the page, the sidebar summary and the donors list all change
      queryClient.invalidateQueries({ queryKey: ["projects", projectId] });
      queryClient.invalidateQueries({ queryKey: ["places"] });
    },
  });
};
