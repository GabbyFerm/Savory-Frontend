import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import type { Recipe } from "../../types";
import { formatMinutes } from "../../utils/formatMinutes";
import RecipeImage from "./RecipeImage";

interface RecipeCardProps {
  recipe: Recipe;
}

/** One recipe in the list on My Recipes. Opens the recipe when you click it */
export default function RecipeCard({ recipe }: RecipeCardProps) {
  const { t } = useTranslation();
  const totalTime = recipe.prepTime + recipe.cookTime;

  // A time of 0 means that the user didn't fill it in, so it is left out
  const facts = [
    totalTime > 0 && formatMinutes(totalTime),
    recipe.servings > 0 && t("myRecipes.serves", { count: recipe.servings }),
  ].filter(Boolean);

  return (
    <Link
      to={`/recipe/${recipe.id}`}
      className="group flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-darkTeal"
    >
      {/* The image is above the text on phones, and beside it on larger screens */}
      <RecipeImage
        imagePath={recipe.imagePath}
        className="w-full h-56 sm:w-56 sm:h-44 lg:w-52 xl:w-56 flex-shrink-0"
      />

      <div className="flex-1 min-w-0">
        <h2 className="font-display text-2xl font-bold leading-tight break-words group-hover:underline decoration-2 underline-offset-4">
          {recipe.title}
        </h2>
        <p className="text-[0.9375rem] font-medium text-darkTeal mt-2 first-letter:uppercase">
          {facts.join(", ")}
        </p>
        {recipe.description && (
          <p className="text-muted mt-1.5 line-clamp-2 break-words">{recipe.description}</p>
        )}
      </div>
    </Link>
  );
}
