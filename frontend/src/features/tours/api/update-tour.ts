import { apiFetch } from "@/lib/utils";
import type { Auth0ContextInterface, User } from "@auth0/auth0-react";
import type { Tour, UpdateTourRequest } from "../types";

export const updateTour = async (
  auth: Auth0ContextInterface<User>,
  tourId: string,
  body: UpdateTourRequest,
) => {
  const authToken = await auth.getAccessTokenSilently();

  return apiFetch<Tour>(`/tours/${tourId}`, {
    authToken,
    method: "PATCH",
    body: JSON.stringify(body),
  });
};
