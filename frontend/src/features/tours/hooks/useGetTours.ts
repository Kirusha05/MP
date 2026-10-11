import { useQuery } from "@tanstack/react-query";
import { getTours } from "../api/get-tours";

export const useGetTours = () => {
  return useQuery({
    queryKey: ["tours"],
    queryFn: getTours,
    meta: {
      errorMessage: "Failed to load tours",
    },
  });
};
