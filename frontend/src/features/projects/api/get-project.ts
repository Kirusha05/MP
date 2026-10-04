import { apiFetch } from "@/lib/utils";
import type { ProjectDetail } from "../types";

export const getProject = (projectId: string) => {
  return apiFetch<ProjectDetail>(`/projects/${projectId}`);
};
