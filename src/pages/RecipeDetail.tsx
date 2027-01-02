import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowLeft, Edit, Trash2 } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { usePageTitle } from "../hooks/usePageTitle";
import { useRecipe } from "../hooks/useRecipe";
import { translateCategory } from "../i18n/names";
import Layout from "../components/layout/Layout";
import Button from "../components/common/Button";
import LoadingSpinner from "../components/common/LoadingSpinner";
import IngredientList from "../components/recipe/IngredientList";
import InstructionSteps from "../components/recipe/InstructionSteps";
import RecipeImage from "../components/recipe/RecipeImage";
import RecipeFacts from "../components/recipe/RecipeFacts";
import ConfirmDeleteModal from "../components/common/ConfirmDeleteModal";
import api from "../api/axios";
import toast from "react-hot-toast";
import { extractErrorMessage } from "../utils/errorHandler";

export default function RecipeDetail() {
  const { t, i18n } = useTranslation();
  const { id = "" } = useParams<{ id: string }>();
  const { user } = useAuth();
  const navigate = useNavigate();
  const { recipe } = useRecipe(id);
  usePageTitle(recipe?.title ?? t("recipe.tabTitle"));
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // Delete recipe
  const handleDelete = async () => {
    if (!recipe) return;

    setIsDeleting(true);
    try {
      await api.delete(`/recipes/${recipe.id}`);
      toast.success(t("recipe.deleted"));
      navigate("/my-recipes");
    } catch (error: unknown) {
      console.error("Failed to delete recipe:", error);
      const message = extractErrorMessage(error, t("recipe.deleteFailed"));
      toast.error(message);
    } finally {
      setIsDeleting(false);
      setShowDeleteModal(false);
    }
  };

  if (!user) return null;

  if (!recipe) {
    return (
      <Layout>
        <LoadingSpinner message={t("recipe.loading")} />
      </Layout>
    );
  }

  // For example "January 2, 2027" in English and "2 januari 2027" in Swedish
  const createdDate = new Date(recipe.createdAt).toLocaleDateString(i18n.language, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <Layout>
      <div className="page-width pb-16 md:pt-7">
        <Link
          to="/my-recipes"
          className="inline-flex items-center gap-2 py-4 md:py-2 font-medium text-darkTeal hover:underline"
        >
          <ArrowLeft size={18} aria-hidden="true" />
          {t("menu.myRecipes")}
        </Link>

        {/* The title is beside the image on computers, and below it on phones */}
        <div className="grid lg:grid-cols-[5fr_6fr] gap-6 lg:gap-14 items-center lg:mt-4">
          <RecipeImage
            imagePath={recipe.imagePath}
            className="lg:order-last w-full h-72 md:h-96 lg:h-[27rem]"
          />

          <div className="min-w-0">
            <p className="text-[0.9375rem] font-semibold text-darkTeal">
              {translateCategory(recipe.categoryName)}
            </p>
            <h1 className="font-display text-4xl md:text-5xl font-bold leading-[1.1] mt-2 break-words">
              {recipe.title}
            </h1>
            {recipe.description && (
              <p className="text-lg text-muted mt-4 break-words">{recipe.description}</p>
            )}

            <div className="mt-6 md:mt-8">
              <RecipeFacts recipe={recipe} />
            </div>

            <div className="flex gap-7 mt-5 md:mt-6">
              <Button variant="link" onClick={() => navigate(`/recipe/${recipe.id}/edit`)}>
                <Edit size={17} aria-hidden="true" />
                {t("recipe.edit")}
              </Button>
              <Button variant="link" onClick={() => setShowDeleteModal(true)}>
                <Trash2 size={17} aria-hidden="true" />
                {t("common.delete")}
              </Button>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-[4fr_6fr] lg:grid-cols-[4fr_7fr] gap-12 lg:gap-16 mt-12 lg:mt-16">
          {/* Stays just below the header while you read the instructions */}
          <section className="min-w-0 md:self-start md:sticky md:top-[calc(var(--header-height)+1.5rem)]">
            <h2 className="font-display text-3xl font-bold mb-3">{t("recipe.ingredients")}</h2>
            <IngredientList ingredients={recipe.ingredients ?? []} />
          </section>

          <section className="min-w-0">
            <h2 className="font-display text-3xl font-bold mb-5">{t("recipe.instructions")}</h2>
            <InstructionSteps instructions={recipe.instructions} />

            <p className="text-sm text-muted mt-10">{t("recipe.added", { date: createdDate })}</p>
          </section>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      <ConfirmDeleteModal
        isOpen={showDeleteModal}
        title={t("recipe.deleteTitle")}
        itemName={recipe.title}
        isDeleting={isDeleting}
        onConfirm={handleDelete}
        onClose={() => setShowDeleteModal(false)}
      />
    </Layout>
  );
}
