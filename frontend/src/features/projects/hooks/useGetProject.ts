import { useQuery } from "@tanstack/react-query";
import { getProject } from "../api/get-project";

export const useGetProject = (projectId: string) => {
  return useQuery({
    queryKey: ["projects", projectId],
    queryFn: () => getProject(projectId),
    enabled: Boolean(projectId),
    staleTime: 0,
    meta: {
      errorMessage: "Failed to load project",
    },
  });
};
