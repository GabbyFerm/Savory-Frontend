import type { Category, Ingredient } from "../types";
import { useApiGet } from "./useApiGet";

const ERROR_KEY = "recipeForm.loadFailed";

/** Fetches what the user can choose from in the recipe form */
export function useRecipeFormChoices() {
  const categories = useApiGet<Category[]>("/categories", ERROR_KEY);
  const ingredients = useApiGet<Ingredient[]>("/ingredients", ERROR_KEY);

  return {
    categories: categories.data ?? [],
    ingredients: ingredients.data ?? [],
    isLoading: categories.isLoading || ingredients.isLoading,
  };
}
