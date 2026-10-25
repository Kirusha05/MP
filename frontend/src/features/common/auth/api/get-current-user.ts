import { apiFetch } from "@/lib/utils";
import type { Auth0ContextInterface, User } from "@auth0/auth0-react";
import type { AppUser } from "../types";

// Auth0 errors meaning the saved session can no longer be renewed without a new login
const EXPIRED_SESSION = new Set(['login_required', 'consent_required', 'missing_refresh_token', 'timeout']);

export const getCurrentUser = async (
  auth: Auth0ContextInterface<User>
) => {
  let authToken: string | undefined;
  try {
    authToken = await auth.getAccessTokenSilently();
  } catch (error) {
    // The session expired: forget it locally, so the site opens as logged out
    // (the user can simply log in again) instead of waiting forever.
    if (EXPIRED_SESSION.has((error as { error?: string }).error ?? '')) {
      await auth.logout({ openUrl: false });
    }
    throw error;
  }
  return apiFetch<AppUser>('/users/me', { authToken })
};