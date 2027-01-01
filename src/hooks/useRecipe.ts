import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import type { Recipe } from "../types";
import { useApiGet } from "./useApiGet";

/** Fetches one recipe. Sends the user back to the list if it can't be loaded */
export function useRecipe(id: string) {
  const navigate = useNavigate();
  const { data: recipe, hasFailed } = useApiGet<Recipe>(
    `/recipes/${encodeURIComponent(id)}`,
    "Failed to load recipe"
  );

  useEffect(() => {
    if (hasFailed) navigate("/my-recipes");
  }, [hasFailed, navigate]);

  return { recipe };
}
