import { useAuth0 } from "@auth0/auth0-react";
import { useMutation } from "@tanstack/react-query";
import { queryClient } from "@/app/query-client";
import { updateProject } from "../api/update-project";
import type { ProjectUpsertBody } from "../types";

export const useUpdateProject = () => {
  const auth = useAuth0();

  return useMutation({
    mutationFn: ({
      projectId,
      body,
    }: {
      projectId: string;
      body: ProjectUpsertBody;
    }) => updateProject(auth, projectId, body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["places"] });
      queryClient.invalidateQueries({ queryKey: ["projects"] });
    },
  });
};
