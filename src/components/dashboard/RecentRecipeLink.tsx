import { Link } from "react-router-dom";
import { ChefHat } from "lucide-react";
import type { Recipe } from "../../types";
import { getImageUrl } from "../../utils/imageUrl";

interface RecentRecipeLinkProps {
  recipe: Recipe;
}

/** One row in Recent Recipes. Opens the recipe when you click it */
export default function RecentRecipeLink({ recipe }: RecentRecipeLinkProps) {
  return (
    <Link
      to={`/recipe/${recipe.id}`}
      className="flex items-center gap-4 p-3 sm:p-4 bg-darkTeal/10 hover:bg-primary/30 rounded-lg transition-colors"
    >
      {recipe.imagePath ? (
        <img
          src={getImageUrl(recipe.imagePath) ?? undefined}
          alt=""
          className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
        />
      ) : (
        <div className="w-16 h-16 rounded-lg bg-darkTeal/10 flex items-center justify-center flex-shrink-0">
          <ChefHat className="text-darkTeal" size={24} />
        </div>
      )}

      {/* The date is below the text on phones, and to the right on larger screens.
          min-w-0 lets the text get narrower than a long recipe name */}
      <div className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <div className="min-w-0">
          <p
            title={recipe.title}
            className="font-semibold text-darkTeal sm:text-lg leading-snug line-clamp-2 break-words"
          >
            {recipe.title}
          </p>
          <p className="text-sm text-darkTeal">
            {recipe.categoryName} • {recipe.cookTime} min cook time
          </p>
        </div>
        <p className="text-sm text-darkTeal/60 flex-shrink-0">
          {new Date(recipe.createdAt).toLocaleDateString()}
        </p>
      </div>
    </Link>
  );
}
