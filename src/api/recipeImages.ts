import api from "./axios";

/** Saves an image for a recipe. It replaces the old one if there is one */
export const uploadRecipeImage = async (recipeId: string, image: File) => {
  const formData = new FormData();
  formData.append("file", image);

  await api.post(`/recipes/${recipeId}/image`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};
