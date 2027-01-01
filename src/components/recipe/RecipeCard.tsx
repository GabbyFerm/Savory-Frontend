import { Link } from "react-router-dom";
import type { Recipe } from "../../types";
import { DEFAULT_RECIPE_IMAGE, getImageUrl } from "../../utils/imageUrl";

interface RecipeCardProps {
  recipe: Recipe;
}

/** One recipe in the list on My Recipes. Opens the recipe when you click it */
export default function RecipeCard({ recipe }: RecipeCardProps) {
  // A time of 0 means that the user didn't fill it in, so it is left out
  const facts = [
    recipe.cookTime > 0 && `${recipe.cookTime} min cook time`,
    recipe.prepTime > 0 && `${recipe.prepTime} min prep time`,
    recipe.servings > 0 && `${recipe.servings} ${recipe.servings === 1 ? "serving" : "servings"}`,
  ].filter(Boolean);

  const showDefaultImage = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const image = e.currentTarget;

    // Without this check the page would try forever if the default image is missing too
    if (!image.src.endsWith(DEFAULT_RECIPE_IMAGE)) image.src = DEFAULT_RECIPE_IMAGE;
  };

  return (
    <Link
      to={`/recipe/${recipe.id}`}
      className="flex flex-col md:flex-row bg-darkTeal/20 rounded-lg overflow-hidden hover:bg-primary/30 transition-colors border border-primary"
    >
      {/* The image is above the text on phones. On larger screens it is as high as the card,
          and narrower when the cards are in two columns */}
      <div className="relative h-40 md:h-auto md:min-h-40 md:w-72 lg:w-48 flex-shrink-0">
        <img
          src={getImageUrl(recipe.imagePath) ?? DEFAULT_RECIPE_IMAGE}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
          loading="lazy"
          onError={showDefaultImage}
        />
      </div>

      {/* No fixed height here, because that cuts the text when a name needs two lines */}
      <div className="flex-1 min-w-0 p-4 pb-5 md:p-5">
        <h2 className="font-display text-xl font-bold text-darkTeal mb-2 leading-tight break-words">
          {recipe.title}
        </h2>
        <p className="text-sm text-darkTeal font-bold mb-2">{facts.join(" • ")}</p>
        <p className="text-darkTeal line-clamp-2 leading-relaxed break-words">
          {recipe.description || "No description available"}
        </p>
      </div>
    </Link>
  );
}
