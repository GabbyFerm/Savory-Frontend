import { DEFAULT_RECIPE_IMAGE, getImageUrl } from "../../utils/imageUrl";

interface RecipeImageProps {
  imagePath: string | null;
  /** The size and shape, which are different on each page */
  className: string;
}

/** The photo of a recipe, or the default photo if it has none or if it can't be loaded.
    The name of the recipe is always beside it, so screen readers can skip the photo */
export default function RecipeImage({ imagePath, className }: RecipeImageProps) {
  const showDefaultImage = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const image = e.currentTarget;

    // Without this check the page would try forever if the default image is missing too
    if (!image.src.endsWith(DEFAULT_RECIPE_IMAGE)) image.src = DEFAULT_RECIPE_IMAGE;
  };

  return (
    <img
      src={getImageUrl(imagePath) ?? DEFAULT_RECIPE_IMAGE}
      alt=""
      className={`rounded-lg object-cover ${className}`}
      loading="lazy"
      onError={showDefaultImage}
    />
  );
}
