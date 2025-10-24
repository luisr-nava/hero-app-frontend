import { useQuery } from "@tanstack/react-query";
import { getHeroesByPageAction } from "../actions/get-heroes-by-page-action";

interface Props {
  page: string;
  limit: string;
  category?: string;
}
export const usePaginateHero = ({ limit, page, category = "all" }: Props) => {
  return useQuery({
    queryKey: ["heroes", category, { page, limit }],
    queryFn: () => getHeroesByPageAction(+page, +limit, category),
    staleTime: 1000 * 60 * 5,
  });
};

