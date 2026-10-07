import { useAuth0 } from "@auth0/auth0-react";
import { useQuery } from "@tanstack/react-query";
import { getMyDonations } from "../api/get-my-donations";

export const useGetMyDonations = () => {
  const auth = useAuth0();

  return useQuery({
    queryKey: ["me", "donations"],
    queryFn: () => getMyDonations(auth),
    enabled: !auth.isLoading && auth.isAuthenticated,
    staleTime: 0,
    meta: {
      errorMessage: "Failed to load your contributions",
    },
  });
};
