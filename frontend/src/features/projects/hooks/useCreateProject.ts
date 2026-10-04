import { useAuth0 } from "@auth0/auth0-react";
import { useMutation } from "@tanstack/react-query";
import { queryClient } from "@/app/query-client";
import { createProject } from "../api/create-project";
import type { ProjectUpsertBody } from "../types";

export const useCreateProject = () => {
  const auth = useAuth0();

  return useMutation({
    mutationFn: (body: ProjectUpsertBody & { place_id: string }) =>
      createProject(auth, body),
    onSuccess: () => {
      // The place now carries a project summary
      queryClient.invalidateQueries({ queryKey: ["places"] });
      queryClient.invalidateQueries({ queryKey: ["projects"] });
    },
  });
};
