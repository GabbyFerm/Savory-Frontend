import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../api/axios";
import { uploadRecipeImage } from "../api/recipeImages";
import LoadingSpinner from "../components/common/LoadingSpinner";
import Layout from "../components/layout/Layout";
import PageHeading from "../components/layout/PageHeading";
import RecipeForm, { type ImageChange } from "../components/recipe/RecipeForm";
import type { Recipe, RecipeRequest } from "../types";
import { extractErrorMessage } from "../utils/errorHandler";

export default function EditRecipe() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState<Recipe | null>(null);

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const response = await api.get<Recipe>(`/recipes/${id}`);
        setRecipe(response.data);
      } catch (error) {
        console.error("Failed to fetch recipe:", error);
        toast.error("Failed to load recipe");
        navigate("/my-recipes");
      }
    };

    if (id) {
      fetchRecipe();
    }
  }, [id, navigate]);

  if (!recipe) {
    return (
      <Layout>
        <LoadingSpinner message="Loading recipe..." />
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

      toast.success("Recipe updated successfully!");
      navigate(`/recipe/${recipe.id}`);
    } catch (error: unknown) {
      console.error("Failed to update recipe:", error);
      toast.error(extractErrorMessage(error, "Failed to update recipe"));
    }
  };

  return (
    <Layout>
      <PageHeading title="Edit Recipe" />
      <RecipeForm
        recipe={recipe}
        submitLabel="Update Recipe"
        submittingLabel="Updating..."
        onSubmit={handleSubmit}
        onCancel={() => navigate(`/recipe/${recipe.id}`)}
      />
    </Layout>
  );
}
