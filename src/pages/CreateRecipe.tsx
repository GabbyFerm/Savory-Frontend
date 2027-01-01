import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../api/axios";
import { uploadRecipeImage } from "../api/recipeImages";
import Layout from "../components/layout/Layout";
import PageHeading from "../components/layout/PageHeading";
import RecipeForm, { type ImageChange } from "../components/recipe/RecipeForm";
import type { Recipe, RecipeRequest } from "../types";
import { extractErrorMessage } from "../utils/errorHandler";

export default function CreateRecipe() {
  const navigate = useNavigate();

  const handleSubmit = async (request: RecipeRequest, { newImage }: ImageChange) => {
    let recipe: Recipe;

    try {
      const response = await api.post<Recipe>("/recipes", request);
      recipe = response.data;
    } catch (error: unknown) {
      console.error("Failed to create recipe:", error);
      toast.error(extractErrorMessage(error, "Failed to create recipe"));
      return;
    }

    try {
      if (newImage) await uploadRecipeImage(recipe.id, newImage);
      toast.success("Recipe created successfully!");
    } catch (error: unknown) {
      // The recipe is already saved, so the user must not send the form again
      console.error("Failed to upload the image:", error);
      const reason = extractErrorMessage(error, "Please try again from the edit page");
      toast.error(`The recipe is saved, but not its image. ${reason}`);
    }

    navigate(`/recipe/${recipe.id}`);
  };

  return (
    <Layout>
      <PageHeading title="Create New Recipe" />
      <RecipeForm
        submitLabel="Create Recipe"
        submittingLabel="Creating..."
        onSubmit={handleSubmit}
        onCancel={() => navigate("/my-recipes")}
      />
    </Layout>
  );
}
