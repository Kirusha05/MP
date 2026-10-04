import { apiFetch } from "@/lib/utils";
import type { Auth0ContextInterface, User } from "@auth0/auth0-react";
import type { MyDonation } from "../types";

export const getMyDonations = async (auth: Auth0ContextInterface<User>) => {
  const authToken = await auth.getAccessTokenSilently();
  return apiFetch<MyDonation[]>("/users/me/donations", { authToken });
};
