import { apiFetch } from "@/lib/utils";
import type { Tour } from "../types";

export const getTours = async () => {
  return apiFetch<Tour[]>("/tours");
};
