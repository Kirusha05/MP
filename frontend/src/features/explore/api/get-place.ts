import { apiFetch } from "@/lib/utils";
import type { Place } from "../types";

export const getPlace = async (
  placeId: string,
) => {
  return apiFetch<Place>(`/places/${placeId}`);
};
