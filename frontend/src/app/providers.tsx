import { Auth0Provider, useAuth0 } from "@auth0/auth0-react";
import { QueryClientProvider } from "@tanstack/react-query";
import { RouterProvider } from "@tanstack/react-router";

import { router } from "./router";
import { queryClient } from "./query-client";
import { useEffect, useState } from "react";
import { useCurrentUser } from "@/features/common/auth/hooks/useCurrentUser";
import { LoadingScreen } from "@/components/layout";

export function Providers() {
  return (
    <Auth0Provider
      domain={import.meta.env.VITE_AUTH0_DOMAIN}
      clientId={import.meta.env.VITE_AUTH0_CLIENT_ID}
      authorizationParams={{
        redirect_uri: window.location.origin,
        audience: import.meta.env.VITE_AUTH0_AUDIENCE,
      }}
      cacheLocation="localstorage"
      // Renew tokens with a refresh token instead of a hidden Auth0 iframe, which browsers that
      // block third-party cookies leave hanging. Falls back to the iframe when there is no
      // refresh token yet (needs "Refresh Token Rotation" enabled in the Auth0 dashboard).
      useRefreshTokens
      useRefreshTokensFallback
      // If silent renewal still gets no answer, give up after a few seconds instead of 60
      authorizeTimeoutInSeconds={8}
      // After login, go back to the page the user came from (e.g. the donate page)
      onRedirectCallback={(appState) => {
        router.navigate({ to: appState?.returnTo ?? "/", replace: true });
      }}
    >
      <QueryClientProvider client={queryClient}>
        <RouterProviderWithContext />
      </QueryClientProvider>
    </Auth0Provider>
  );
}

// writing this as a separate context so we can use the useAuth0 hook and populate the router context with auth data
function RouterProviderWithContext() {
  const { isAuthenticated, isLoading: isAuth0Loading } = useAuth0();
  const { data: user } = useCurrentUser();

  const [isFakeLoading, setIsFakeLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setIsFakeLoading(false);
    }, 500)
  }, [])

  // using fake loading during dev for better loading visual on fast localhost.
  // The site does not wait for the user's profile: it shows right away and the user menu
  // fills in once the profile has loaded.
  if (isFakeLoading) {
    return <LoadingScreen />
  }

  const isAdmin = user?.role === "admin";

  return (
    <RouterProvider
      router={router}
      context={{
        auth: { isAuthenticated, isLoading: isFakeLoading, isAdmin },
      }}
    />
  );
}
