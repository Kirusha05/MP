import { apiFetch } from "@/lib/utils";
import type { Auth0ContextInterface, User } from "@auth0/auth0-react";
import type { Place, UpdatePlaceRequest } from "../types";

export const updatePlace = async (
  auth: Auth0ContextInterface<User>,
  placeId: string,
  body: UpdatePlaceRequest,
) => {
  const authToken = await auth.getAccessTokenSilently();

  return apiFetch<Place>(`/places/${placeId}`, {
    authToken,
    method: "PATCH",
    body: JSON.stringify(body),
  });
};
