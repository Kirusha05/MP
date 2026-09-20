import { apiFetch } from "@/lib/utils";
import type { Event } from "../types";

export const getProject = (projectId: string) => {
  return apiFetch<Event>(`/projects/${projectId}`);
};
