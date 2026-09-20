import { useQuery } from "@tanstack/react-query";
import { getProjects } from "../api/get-projects";
import type { SearchEventType } from "../types";

export const useGetProjects = (eventType?: SearchEventType) => {
  return useQuery({
    queryKey: ["projects", eventType],
    queryFn: () => getProjects(eventType),
    meta: {
      errorMessage: "Failed to load projcts",
    },
  });
};
