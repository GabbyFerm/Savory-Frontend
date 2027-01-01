/** Shown for recipes without an image */
export const DEFAULT_RECIPE_IMAGE = `${import.meta.env.BASE_URL}recipes/recipe-default.jpg`;

// VITE_API_URL ends with /api, but the images are served from the address without it
const IMAGE_BASE_URL = import.meta.env.VITE_API_URL?.replace(/\/api$/, "");

/** Turns the image path that the API returns into a full address, or null if there is no image */
export const getImageUrl = (imagePath: string | null) =>
  imagePath ? `${IMAGE_BASE_URL}${imagePath}` : null;
