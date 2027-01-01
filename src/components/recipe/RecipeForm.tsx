import { useId, useState } from "react";
import { Plus, PlusCircle, Save } from "lucide-react";
import toast from "react-hot-toast";
import { useRecipeFormChoices } from "../../hooks/useRecipeFormChoices";
import type { Ingredient, Recipe, RecipeRequest } from "../../types";
import { getImageUrl } from "../../utils/imageUrl";
import Button from "../common/Button";
import FieldLabel from "../common/FieldLabel";
import ImageUpload from "../common/ImageUpload";
import Input from "../common/Input";
import LoadingSpinner from "../common/LoadingSpinner";
import Select from "../common/Select";
import TextArea from "../common/TextArea";
import NewIngredientModal from "../ingredient/NewIngredientModal";
import IngredientRows from "./IngredientRows";
import {
  createIngredientRow,
  findFormError,
  getInitialValues,
  toRecipeRequest,
  type RecipeFormValues,
} from "./recipeFormValues";

/** What should happen with the image when the recipe is saved */
export interface ImageChange {
  newImage: File | null;
  removeSavedImage: boolean;
}

interface RecipeFormProps {
  /** The recipe to edit. Leave it out to make a new one */
  recipe?: Recipe;
  submitLabel: string;
  submittingLabel: string;
  /** Saves the recipe. The page decides how, and shows its own messages */
  onSubmit: (request: RecipeRequest, imageChange: ImageChange) => Promise<void>;
  onCancel: () => void;
}

/** The form for both creating and editing a recipe */
export default function RecipeForm({
  recipe,
  submitLabel,
  submittingLabel,
  onSubmit,
  onCancel,
}: RecipeFormProps) {
  const imageFieldId = useId();
  const [values, setValues] = useState(() => getInitialValues(recipe));
  const [newImage, setNewImage] = useState<File | null>(null);
  const [removeSavedImage, setRemoveSavedImage] = useState(false);

  const { categories, ingredients: savedIngredients, isLoading } = useRecipeFormChoices();
  // Ingredients that the user made while filling in this form
  const [newIngredients, setNewIngredients] = useState<Ingredient[]>([]);
  const ingredients = [...savedIngredients, ...newIngredients];

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isIngredientModalOpen, setIsIngredientModalOpen] = useState(false);

  // Changes one or more fields and keeps the rest
  const updateValues = (changes: Partial<RecipeFormValues>) =>
    setValues((current) => ({ ...current, ...changes }));

  const handleImageRemove = () => {
    setNewImage(null);
    // Only an image that was already saved needs to be removed on the server
    setRemoveSavedImage(Boolean(recipe?.imagePath));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const formError = findFormError(values, ingredients);
    if (formError) {
      toast.error(formError);
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit(toRecipeRequest(values), { newImage, removeSavedImage });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) return <LoadingSpinner message="Loading form..." />;

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <FieldLabel text="Recipe Image" htmlFor={imageFieldId} />
          <ImageUpload
            id={imageFieldId}
            currentImage={getImageUrl(recipe?.imagePath ?? null)}
            onImageSelect={setNewImage}
            onImageRemove={handleImageRemove}
            disabled={isSubmitting}
          />
        </div>

        <Input
          label="Recipe Title"
          type="text"
          value={values.title}
          onChange={(e) => updateValues({ title: e.target.value })}
          placeholder="e.g., Pasta Alfredo"
          required
          disabled={isSubmitting}
        />

        <Select
          label="Category"
          placeholder="Select a category"
          options={categories.map(({ id, name }) => ({ value: id, label: name }))}
          value={values.categoryId}
          onChange={(e) => updateValues({ categoryId: e.target.value })}
          required
          disabled={isSubmitting}
        />

        {/* Times and servings */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input
            label="Prep Time (min)"
            type="number"
            value={values.prepTime}
            onChange={(e) => updateValues({ prepTime: Number(e.target.value) })}
            min="0"
            required
            disabled={isSubmitting}
          />
          <Input
            label="Cook Time (min)"
            type="number"
            value={values.cookTime}
            onChange={(e) => updateValues({ cookTime: Number(e.target.value) })}
            min="0"
            required
            disabled={isSubmitting}
          />
          <Input
            label="Servings"
            type="number"
            value={values.servings}
            onChange={(e) => updateValues({ servings: Number(e.target.value) })}
            min="1"
            required
            disabled={isSubmitting}
          />
        </div>

        <TextArea
          label="Description"
          value={values.description}
          onChange={(e) => updateValues({ description: e.target.value })}
          placeholder="A brief description of your recipe..."
          rows={3}
          disabled={isSubmitting}
        />

        <TextArea
          label="Instructions"
          value={values.instructions}
          onChange={(e) => updateValues({ instructions: e.target.value })}
          placeholder="Step-by-step cooking instructions..."
          rows={6}
          required
          disabled={isSubmitting}
        />

        <div>
          <div className="flex justify-between items-center mb-4">
            <FieldLabel text="Ingredients" required />
            <div className="flex gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsIngredientModalOpen(true)}
                disabled={isSubmitting}
                className="flex items-center gap-2 text-sm"
              >
                <PlusCircle size={16} />
                New Ingredient
              </Button>
              <Button
                type="button"
                variant="secondary"
                onClick={() =>
                  updateValues({
                    ingredientRows: [...values.ingredientRows, createIngredientRow()],
                  })
                }
                disabled={isSubmitting}
                className="flex items-center gap-2 text-sm"
              >
                <Plus size={16} />
                Add to Recipe
              </Button>
            </div>
          </div>

          <IngredientRows
            rows={values.ingredientRows}
            ingredients={ingredients}
            onChange={(ingredientRows) => updateValues({ ingredientRows })}
            disabled={isSubmitting}
          />
        </div>

        <div className="flex gap-4 pt-4">
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
            disabled={isSubmitting}
            fullWidth
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="secondary"
            disabled={isSubmitting}
            fullWidth
            className="flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                {submittingLabel}
              </>
            ) : (
              <>
                <Save size={20} />
                {submitLabel}
              </>
            )}
          </Button>
        </div>
      </form>

      <NewIngredientModal
        isOpen={isIngredientModalOpen}
        onClose={() => setIsIngredientModalOpen(false)}
        onCreated={(ingredient) => setNewIngredients((current) => [...current, ingredient])}
      />
    </div>
  );
}
