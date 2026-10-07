import { useQuery } from "@tanstack/react-query";
import { getDonations } from "../api/get-donations";

export const useGetDonations = (projectId: string) => {
  return useQuery({
    queryKey: ["projects", projectId, "donations"],
    queryFn: () => getDonations(projectId),
  });
};
