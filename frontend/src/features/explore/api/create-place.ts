import { apiFetch } from "@/lib/utils";
import type { Auth0ContextInterface, User } from "@auth0/auth0-react";
import type { CreatePlaceRequest, Place } from "../types";

export const createPlace = async (
  auth: Auth0ContextInterface<User>,
  body: CreatePlaceRequest,
) => {
  const authToken = await auth.getAccessTokenSilently();

  return apiFetch<Place>("/places", {
    authToken,
    method: "POST",
    body: JSON.stringify(body),
  });
};
