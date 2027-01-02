import { useEffect } from "react";
import { findIngredientsByTranslatedName } from "../i18n/names";
import type { PagedResult, Recipe } from "../types";
import { useApiGet } from "./useApiGet";

const PAGE_SIZE = 10;

/** The names that the API uses for sorting */
export type RecipeSortBy = "title" | "categoryname" | "createddate" | "cooktime";

interface RecipeFilters {
  searchTerm: string;
  sortBy: RecipeSortBy;
  pageNumber: number;
}

/** Fetches one page of the user's recipes */
export function useRecipes({ searchTerm, sortBy, pageNumber }: RecipeFilters) {
  const params = new URLSearchParams({
    sortBy,
    // The newest recipe first, but titles from A to Z and the shortest time first
    sortOrder: sortBy === "createddate" ? "desc" : "asc",
    pageNumber: String(pageNumber),
    pageSize: String(PAGE_SIZE),
  });

  // The same text is used for both the title and the ingredients
  if (searchTerm) {
    params.set("searchTerm", searchTerm);
    params.set("ingredientName", searchTerm);
    findIngredientsByTranslatedName(searchTerm).forEach((name) =>
      params.append("translatedIngredientNames", name)
    );
  }

  const { data, isLoading, reload } = useApiGet<PagedResult<Recipe>>(
    `/recipes?${params}`,
    "myRecipes.loadFailed"
  );

  // Get the latest recipes when the user comes back to this browser tab
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (!document.hidden) reload();
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, [reload]);

  return {
    recipes: data?.items ?? [],
    totalPages: data?.totalPages ?? 1,
    totalCount: data?.totalCount ?? 0,
    isLoading,
  };
}
