import { apiFetch } from "@/lib/utils";
import type { Auth0ContextInterface, User } from "@auth0/auth0-react";
import type { Project, ProjectUpsertBody } from "../types";

export const createProject = async (
  auth: Auth0ContextInterface<User>,
  body: ProjectUpsertBody & { place_id: string },
) => {
  const authToken = await auth.getAccessTokenSilently();

  return apiFetch<Project>("/projects", {
    authToken,
    method: "POST",
    body: JSON.stringify(body),
  });
};
