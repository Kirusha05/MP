import { apiFetch } from "@/lib/utils";
import type { Auth0ContextInterface, User } from "@auth0/auth0-react";
import type { Place, PlaceFilters } from "../types";

const buildSearchParams = (filters?: PlaceFilters) => {
  if (!filters) return "";

  const searchParams = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      searchParams.set(key, String(value));
    }
  });

  const query = searchParams.toString();
  return query ? `?${query}` : "";
};

export const getPlaces = async (
  auth: Auth0ContextInterface<User>,
  filters?: PlaceFilters,
) => {
  const authToken = await auth.getAccessTokenSilently();
  return apiFetch<Place[]>(`/places${buildSearchParams(filters)}`, {
    authToken,
  });
};
