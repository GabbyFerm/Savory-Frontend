import type { Ingredient } from "../types";
import { useApiGet } from "./useApiGet";

/** Fetches the ingredients that the user has made, without the shared ones */
export function useOwnIngredients() {
  const { data, isLoading, hasFailed, reload } = useApiGet<Ingredient[]>(
    "/ingredients?onlyOwn=true",
    "Failed to load your ingredients"
  );

  return { ingredients: data ?? [], isLoading, hasFailed, reload };
}
