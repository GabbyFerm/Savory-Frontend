import { useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import toast from "react-hot-toast";
import api from "../api/axios";
import { uploadRecipeImage } from "../api/recipeImages";
import LoadingSpinner from "../components/common/LoadingSpinner";
import Layout from "../components/layout/Layout";
import PageHeading from "../components/layout/PageHeading";
import RecipeForm, { type ImageChange } from "../components/recipe/RecipeForm";
import { useRecipe } from "../hooks/useRecipe";
import type { RecipeRequest } from "../types";
import { extractErrorMessage } from "../utils/errorHandler";

export default function EditRecipe() {
  const { t } = useTranslation();
  const { id = "" } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { recipe } = useRecipe(id);

  if (!recipe) {
    return (
      <Layout>
        <LoadingSpinner message={t("recipe.loading")} />
      </Layout>
    );
  }

  const handleSubmit = async (
    request: RecipeRequest,
    { newImage, removeSavedImage }: ImageChange
  ) => {
    try {
      await api.put(`/recipes/${recipe.id}`, { id: recipe.id, ...request });

      if (newImage) {
        await uploadRecipeImage(recipe.id, newImage);
      } else if (removeSavedImage) {
        await api.delete(`/recipes/${recipe.id}/image`);
      }

      toast.success(t("recipeForm.saved"));
      navigate(`/recipe/${recipe.id}`);
    } catch (error: unknown) {
      console.error("Failed to update recipe:", error);
      toast.error(extractErrorMessage(error, t("recipeForm.saveFailed")));
    }
  };

  return (
    <Layout>
      <PageHeading title={t("recipeForm.editTitle")} />
      <RecipeForm
        recipe={recipe}
        submitLabel={t("recipeForm.save")}
        submittingLabel={t("recipeForm.saving")}
        onSubmit={handleSubmit}
        onCancel={() => navigate(`/recipe/${recipe.id}`)}
      />
    </Layout>
  );
}
