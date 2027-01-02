import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import toast from "react-hot-toast";
import api from "../api/axios";
import { uploadRecipeImage } from "../api/recipeImages";
import Layout from "../components/layout/Layout";
import PageHeading from "../components/layout/PageHeading";
import RecipeForm, { type ImageChange } from "../components/recipe/RecipeForm";
import type { Recipe, RecipeRequest } from "../types";
import { extractErrorMessage } from "../utils/errorHandler";

export default function CreateRecipe() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const handleSubmit = async (request: RecipeRequest, { newImage }: ImageChange) => {
    let recipe: Recipe;

    try {
      const response = await api.post<Recipe>("/recipes", request);
      recipe = response.data;
    } catch (error: unknown) {
      console.error("Failed to create recipe:", error);
      toast.error(extractErrorMessage(error, t("recipeForm.createFailed")));
      return;
    }

    try {
      if (newImage) await uploadRecipeImage(recipe.id, newImage);
      toast.success(t("recipeForm.created"));
    } catch (error: unknown) {
      // The recipe is already saved, so the user must not send the form again
      console.error("Failed to upload the image:", error);
      const reason = extractErrorMessage(error, t("recipeForm.tryImageAgain"));
      toast.error(t("recipeForm.savedWithoutImage", { reason }));
    }

    navigate(`/recipe/${recipe.id}`);
  };

  return (
    <Layout>
      <PageHeading title={t("menu.newRecipe")} />
      <RecipeForm
        submitLabel={t("recipeForm.create")}
        submittingLabel={t("recipeForm.creating")}
        onSubmit={handleSubmit}
        onCancel={() => navigate("/my-recipes")}
      />
    </Layout>
  );
}
