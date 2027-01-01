import type { Category, Ingredient } from "../types";
import { useApiGet } from "./useApiGet";

const ERROR_MESSAGE = "Failed to load form data";

/** Fetches what the user can choose from in the recipe form */
export function useRecipeFormChoices() {
  const categories = useApiGet<Category[]>("/categories", ERROR_MESSAGE);
  const ingredients = useApiGet<Ingredient[]>("/ingredients", ERROR_MESSAGE);

  return {
    categories: categories.data ?? [],
    ingredients: ingredients.data ?? [],
    isLoading: categories.isLoading || ingredients.isLoading,
  };
}
