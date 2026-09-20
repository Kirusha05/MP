import { useAuth0 } from "@auth0/auth0-react";
import { useMutation } from "@tanstack/react-query";
import type { CreateEventRequest } from "../types";
import { createProject } from "../api/create-project";
import { queryClient } from "@/app/query-client";

export const useCreateProject = () => {
  const auth = useAuth0();

  return useMutation({
    mutationFn: (body: CreateEventRequest) => createProject(auth, body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
    },
  });
};
