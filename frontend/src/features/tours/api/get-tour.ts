import { apiFetch } from "@/lib/utils";
import type { Tour } from "../types";

export const getTour = async (
  tourId: string,
) => {
  return apiFetch<Tour>(`/tours/${tourId}`);
};
