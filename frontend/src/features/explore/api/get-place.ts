import { apiFetch } from "@/lib/utils";
import type { Auth0ContextInterface, User } from "@auth0/auth0-react";
import type { Place } from "../types";

export const getPlace = async (
  auth: Auth0ContextInterface<User>,
  placeId: string,
) => {
  const authToken = await auth.getAccessTokenSilently();
  return apiFetch<Place>(`/places/${placeId}`, { authToken });
};
