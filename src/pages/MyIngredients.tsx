import { useState } from "react";
import { Edit, PlusCircle, Trash2 } from "lucide-react";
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
import { extractErrorMessage } from "../utils/errorHandler";

/** The user's own ingredients, where they can be added, renamed and deleted */
export default function MyIngredients() {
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
      toast.success(`Ingredient "${ingredientToDelete.name}" deleted`);
      reload();
    } catch (error: unknown) {
      // For example when a recipe still uses the ingredient. The API explains why
      console.error("Failed to delete ingredient:", error);
      toast.error(extractErrorMessage(error, "Failed to delete ingredient"));
    } finally {
      setIsDeleting(false);
      setIngredientToDelete(null);
    }
  };

  const renderIngredients = () => {
    if (isLoading) return <LoadingSpinner message="Loading your ingredients..." />;

    if (hasFailed) {
      return (
        <div className="text-center py-12">
          <p className="text-darkTeal mb-4">Your ingredients could not be loaded.</p>
          <Button variant="secondary" onClick={reload}>
            Try again
          </Button>
        </div>
      );
    }

    if (ingredients.length === 0) {
      return (
        <p className="text-darkTeal/60 text-center py-12 border-2 border-dashed border-primary/30 rounded-lg">
          You haven't made any ingredients yet.
        </p>
      );
    }

    return (
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {ingredients.map((ingredient) => (
          <li
            key={ingredient.id}
            className="flex items-center justify-between gap-2 bg-primary/20 border border-primary rounded-lg px-4 py-3"
          >
            {/* min-w-0 and break-words keep a long name inside its box */}
            <div className="min-w-0">
              <p className="font-semibold text-darkTeal break-words">{ingredient.name}</p>
              <p className="text-sm text-darkTeal/70">{ingredient.unit}</p>
            </div>

            <div className="flex flex-shrink-0">
              <button
                type="button"
                onClick={() => setIngredientToRename(ingredient)}
                aria-label={`Rename ${ingredient.name}`}
                className="p-2 text-darkTeal hover:bg-primary/30 rounded-lg transition-colors"
              >
                <Edit size={18} />
              </button>
              <button
                type="button"
                onClick={() => setIngredientToDelete(ingredient)}
                aria-label={`Delete ${ingredient.name}`}
                className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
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
      <PageHeading title="My Ingredients" />

      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <p className="text-darkTeal/80">
            These are the ingredients you have made. Only you can see them.
          </p>
          <Button
            variant="secondary"
            onClick={() => setIsNewModalOpen(true)}
            className="flex items-center justify-center gap-2 flex-shrink-0"
          >
            <PlusCircle size={18} />
            New Ingredient
          </Button>
        </div>

        {renderIngredients()}
      </div>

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
        title="Delete Ingredient?"
        itemName={ingredientToDelete?.name ?? ""}
        isDeleting={isDeleting}
        onConfirm={handleDelete}
        onClose={() => setIngredientToDelete(null)}
      />
    </Layout>
  );
}
