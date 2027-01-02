import { Link } from "react-router-dom";
import { translateCategory } from "../../i18n/names";
import type { Recipe } from "../../types";
import RecipeImage from "../recipe/RecipeImage";

interface FeaturedRecipeProps {
  recipe: Recipe;
}

/** The newest recipe, with a large photo. Opens the recipe when you click it */
export default function FeaturedRecipe({ recipe }: FeaturedRecipeProps) {
  return (
    <Link
      to={`/recipe/${recipe.id}`}
      className="group block rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-darkTeal"
    >
      <RecipeImage imagePath={recipe.imagePath} className="w-full h-60 md:h-80" />
      <p className="text-[0.9375rem] font-medium text-darkTeal mt-4">
        {translateCategory(recipe.categoryName)}
      </p>
      <h3 className="font-display text-3xl font-bold leading-tight mt-1 break-words group-hover:underline decoration-2 underline-offset-4">
        {recipe.title}
      </h3>
      {recipe.description && (
        <p className="text-muted mt-2 line-clamp-2 break-words">{recipe.description}</p>
      )}
    </Link>
  );
}
