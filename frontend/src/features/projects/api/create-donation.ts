import { apiFetch } from "@/lib/utils";
import type { Auth0ContextInterface, User } from "@auth0/auth0-react";
import type { CreateDonationRequest, Donation } from "../types";

export const createDonation = async (
  auth: Auth0ContextInterface<User>,
  projectId: string,
  body: CreateDonationRequest,
) => {
  const authToken = await auth.getAccessTokenSilently();

  return apiFetch<Donation>(`/projects/${projectId}/donations`, {
    authToken,
    method: "POST",
    body: JSON.stringify(body),
  });
};
