import { heroApi } from "../api/hero.api";
import type { Hero } from "../types/heroes.interface";

const BASE_URL = import.meta.env.VITE_API_URL;
interface Options {
  name?: string;
  team?: string;
  category?: string;
  universe?: string;
  status?: string;
  strength?: string;
}
export const searchHeroAction = async (options: Options) => {
  const { name, category, status, team, universe, strength } = options;
  if (!name && !category && !status && !team && !universe && !strength) {
    return [];
  }

  const { data } = await heroApi.get<Hero[]>(`/search`, {
    params: {
      name,
      category,
      status,
      team,
      universe,
      strength,
    },
  });

  return data.map((hero) => ({
    ...hero,
    image: `${BASE_URL}/images/${hero.image}`,
  }))
};

