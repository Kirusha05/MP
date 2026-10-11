import { apiFetch } from "@/lib/utils";
import type { Auth0ContextInterface, User } from "@auth0/auth0-react";

export const deleteTour = async (
  auth: Auth0ContextInterface<User>,
  tourId: string,
) => {
  const authToken = await auth.getAccessTokenSilently();

  return apiFetch<void>(`/tours/${tourId}`, {
    authToken,
    method: "DELETE",
  });
};
