import { useQuery } from "@tanstack/react-query";
import { getTour } from "../api/get-tour";

export const useGetTour = (tourId: string | null) => {
  return useQuery({
    queryKey: ["tours", tourId],
    queryFn: () => getTour(tourId!),
    enabled: !!tourId,
    meta: {
      errorMessage: "Failed to load tour",
    },
  });
};
