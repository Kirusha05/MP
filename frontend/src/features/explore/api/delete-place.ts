import { apiFetch } from "@/lib/utils";
import type { Auth0ContextInterface, User } from "@auth0/auth0-react";

export const deletePlace = async (
  auth: Auth0ContextInterface<User>,
  placeId: string,
) => {
  const authToken = await auth.getAccessTokenSilently();

  return apiFetch<void>(`/places/${placeId}`, {
    authToken,
    method: "DELETE",
  });
};
