import { apiFetch } from "@/lib/utils";
import type { Auth0ContextInterface, User } from "@auth0/auth0-react";
import type { Donation, PayDonationRequest } from "../types";

// Demo payment: the backend resolves the donation with the outcome we send.
export const payDonation = async (
  auth: Auth0ContextInterface<User>,
  projectId: string,
  donationId: string,
  body: PayDonationRequest,
) => {
  const authToken = await auth.getAccessTokenSilently();

  return apiFetch<Donation>(
    `/projects/${projectId}/donations/${donationId}/pay`,
    { authToken, method: "POST", body: JSON.stringify(body) },
  );
};
