import { apiFetch } from "@/lib/utils";
import type { Auth0ContextInterface, User } from "@auth0/auth0-react";
import type { Project, ProjectUpsertBody } from "../types";

export const updateProject = async (
  auth: Auth0ContextInterface<User>,
  projectId: string,
  body: ProjectUpsertBody,
) => {
  const authToken = await auth.getAccessTokenSilently();

  return apiFetch<Project>(`/projects/${projectId}`, {
    authToken,
    method: "PATCH",
    body: JSON.stringify(body),
  });
};
