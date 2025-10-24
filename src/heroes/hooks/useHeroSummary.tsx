import { useQuery } from "@tanstack/react-query";
import { getSumaryAction } from "../actions/get-summary.action";

export const useHeroSummary = () => {
  return useQuery({
    queryKey: ["summary-information"],
    queryFn: () => getSumaryAction(),
    staleTime: 1000 * 60 * 5,
  });
};

