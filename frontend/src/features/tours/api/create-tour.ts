import { apiFetch } from "@/lib/utils";
import type { Auth0ContextInterface, User } from "@auth0/auth0-react";
import type { CreateTourRequest, Tour } from "../types";

export const createTour = async (
  auth: Auth0ContextInterface<User>,
  body: CreateTourRequest,
) => {
  const authToken = await auth.getAccessTokenSilently();

  return apiFetch<Tour>("/tours", {
    authToken,
    method: "POST",
    body: JSON.stringify(body),
  });
};
