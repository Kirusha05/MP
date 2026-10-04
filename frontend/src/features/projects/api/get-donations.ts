import { apiFetch } from "@/lib/utils";
import type { PublicDonation } from "../types";

export const getDonations = (projectId: string) => {
  return apiFetch<PublicDonation[]>(`/projects/${projectId}/donations`);
};
