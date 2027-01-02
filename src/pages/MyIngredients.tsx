import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Edit, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import api from "../api/axios";
import Button from "../components/common/Button";
import ConfirmDeleteModal from "../components/common/ConfirmDeleteModal";
import LoadingSpinner from "../components/common/LoadingSpinner";
import NewIngredientModal from "../components/ingredient/NewIngredientModal";
import RenameIngredientModal from "../components/ingredient/RenameIngredientModal";
import Layout from "../components/layout/Layout";
import PageHeading from "../components/layout/PageHeading";
import { useOwnIngredients } from "../hooks/useOwnIngredients";
import type { Ingredient } from "../types";
import { translateUnit } from "../utils/units";
import { extractErrorMessage } from "../utils/errorHandler";

/** The user's own ingredients, where they can be added, renamed and deleted */
export default function MyIngredients() {
  const { t } = useTranslation();
  const { ingredients, isLoading, hasFailed, reload } = useOwnIngredients();
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);
  const [ingredientToRename, setIngredientToRename] = useState<Ingredient | null>(null);
  const [ingredientToDelete, setIngredientToDelete] = useState<Ingredient | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (!ingredientToDelete) return;

    setIsDeleting(true);
    try {
      await api.delete(`/ingredients/${ingredientToDelete.id}`);
      toast.success(t("myIngredients.deleted", { name: ingredientToDelete.name }));
      reload();
    } catch (error: unknown) {
      // For example when a recipe still uses the ingredient. The API explains why
      console.error("Failed to delete ingredient:", error);
      toast.error(extractErrorMessage(error, t("myIngredients.deleteFailed")));
    } finally {
      setIsDeleting(false);
      setIngredientToDelete(null);
    }
  };

  const renderIngredients = () => {
    if (isLoading) return <LoadingSpinner message={t("myIngredients.loading")} />;

    if (hasFailed) {
      return (
        <div>
          <p className="text-muted mb-4">{t("myIngredients.couldNotLoad")}</p>
          <Button onClick={reload}>{t("myIngredients.tryAgain")}</Button>
        </div>
      );
    }

    if (ingredients.length === 0) {
      return <p className="text-muted">{t("myIngredients.empty")}</p>;
    }

    return (
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12">
        {ingredients.map((ingredient) => (
          <li
            key={ingredient.id}
            className="flex items-center justify-between gap-2 border-b border-line py-3"
          >
            {/* min-w-0 and break-words keep a long name inside its column */}
            <div className="min-w-0">
              <p className="font-medium break-words">{ingredient.name}</p>
              <p className="text-sm text-muted">{translateUnit(ingredient.unit)}</p>
            </div>

            <div className="flex flex-shrink-0">
              <button
                type="button"
                onClick={() => setIngredientToRename(ingredient)}
                aria-label={t("myIngredients.rename", { name: ingredient.name })}
                className="p-2 text-darkTeal hover:bg-darkTeal/10 rounded-lg transition-colors"
              >
                <Edit size={18} />
              </button>
              <button
                type="button"
                onClick={() => setIngredientToDelete(ingredient)}
                aria-label={t("myIngredients.delete", { name: ingredient.name })}
                className="p-2 text-red-700 hover:bg-red-50 rounded-lg transition-colors"
              >
                <Trash2 size={18} />
              </button>
            </div>
          </li>
        ))}
      </ul>
    );
  };

  return (
    <Layout>
      <PageHeading title={t("myIngredients.title")} subtitle={t("myIngredients.subtitle")}>
        <Button onClick={() => setIsNewModalOpen(true)}>{t("myIngredients.new")}</Button>
      </PageHeading>

      <div className="page-width pt-6 pb-16">{renderIngredients()}</div>

      <NewIngredientModal
        isOpen={isNewModalOpen}
        onClose={() => setIsNewModalOpen(false)}
        onCreated={reload}
      />

      {ingredientToRename && (
        <RenameIngredientModal
          ingredient={ingredientToRename}
          onClose={() => setIngredientToRename(null)}
          onRenamed={reload}
        />
      )}

      <ConfirmDeleteModal
        isOpen={ingredientToDelete !== null}
        title={t("myIngredients.deleteTitle")}
        itemName={ingredientToDelete?.name ?? ""}
        isDeleting={isDeleting}
        onConfirm={handleDelete}
        onClose={() => setIngredientToDelete(null)}
      />
    </Layout>
  );
}
