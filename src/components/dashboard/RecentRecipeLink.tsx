import { Link } from "react-router-dom";
import { translateCategory } from "../../i18n/names";
import type { Recipe } from "../../types";
import { formatMinutes } from "../../utils/formatMinutes";
import RecipeImage from "../recipe/RecipeImage";

interface RecentRecipeLinkProps {
  recipe: Recipe;
}

/** One row in Recent recipes. Opens the recipe when you click it */
export default function RecentRecipeLink({ recipe }: RecentRecipeLinkProps) {
  const totalTime = formatMinutes(recipe.prepTime + recipe.cookTime);
  const facts = [translateCategory(recipe.categoryName), totalTime].filter(Boolean).join(", ");

  return (
    <Link
      to={`/recipe/${recipe.id}`}
      className="group flex items-center gap-4 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-darkTeal"
    >
      <RecipeImage imagePath={recipe.imagePath} className="w-24 h-20 flex-shrink-0" />

      {/* min-w-0 lets the text get narrower than a long recipe name */}
      <div className="min-w-0">
        <h3 className="font-display text-lg font-bold leading-snug line-clamp-2 break-words group-hover:underline decoration-2 underline-offset-4">
          {recipe.title}
        </h3>
        <p className="text-sm text-muted mt-1">{facts}</p>
      </div>
    </Link>
  );
}
