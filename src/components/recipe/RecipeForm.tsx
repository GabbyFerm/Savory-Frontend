import { useId, useState } from "react";
import { useTranslation } from "react-i18next";
import { Save } from "lucide-react";
import toast from "react-hot-toast";
import { useRecipeFormChoices } from "../../hooks/useRecipeFormChoices";
import { translateCategory, translateIngredient } from "../../i18n/names";
import type { Ingredient, Recipe, RecipeRequest } from "../../types";
import { getImageUrl } from "../../utils/imageUrl";
import Button from "../common/Button";
import FieldLabel from "../common/FieldLabel";
import ImageUpload from "../common/ImageUpload";
import Input from "../common/Input";
import LoadingSpinner from "../common/LoadingSpinner";
import Select from "../common/Select";
import TextArea from "../common/TextArea";
import AddIngredient from "./AddIngredient";
import IngredientRows from "./IngredientRows";
import {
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
  const { t } = useTranslation();
  const imageFieldId = useId();
  const [values, setValues] = useState(() => getInitialValues(recipe));
  const [newImage, setNewImage] = useState<File | null>(null);
  const [removeSavedImage, setRemoveSavedImage] = useState(false);

  const { categories, ingredients: savedIngredients, isLoading } = useRecipeFormChoices();
  // Ingredients that the user made while filling in this form
  const [newIngredients, setNewIngredients] = useState<Ingredient[]>([]);
  const ingredients = [...savedIngredients, ...newIngredients];

  // The name of an ingredient that is picked but not added to the recipe yet
  const [unfinishedIngredient, setUnfinishedIngredient] = useState<string | null>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);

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

    const formError = unfinishedIngredient
      ? t("recipeForm.ingredientUnfinished", {
          name: translateIngredient(unfinishedIngredient),
        })
      : findFormError(values);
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

  if (isLoading) return <LoadingSpinner message={t("recipeForm.loading")} />;

  return (
    <form onSubmit={handleSubmit} className="page-width pt-6 pb-16">
      {/* The photo is to the right on computers, like on the recipe page, and first on phones */}
      <div className="grid lg:grid-cols-[1fr_22rem] gap-6 lg:gap-14">
        <div className="lg:order-last">
          <FieldLabel text={t("recipeForm.photo")} htmlFor={imageFieldId} />
          <ImageUpload
            id={imageFieldId}
            currentImage={getImageUrl(recipe?.imagePath ?? null)}
            onImageSelect={setNewImage}
            onImageRemove={handleImageRemove}
            disabled={isSubmitting}
          />
        </div>

        <div className="min-w-0 space-y-6">
          <Input
            label={t("recipeForm.title")}
            type="text"
            value={values.title}
            onChange={(e) => updateValues({ title: e.target.value })}
            placeholder={t("recipeForm.titlePlaceholder")}
            required
            disabled={isSubmitting}
          />

          <Select
            label={t("recipeForm.category")}
            placeholder={t("recipeForm.categoryPlaceholder")}
            options={categories.map(({ id, name }) => ({
              value: id,
              label: translateCategory(name),
            }))}
            value={values.categoryId}
            onChange={(e) => updateValues({ categoryId: e.target.value })}
            required
            disabled={isSubmitting}
          />

          {/* Times and servings */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Input
              label={t("recipeForm.prepTime")}
              type="number"
              value={values.prepTime}
              onChange={(e) => updateValues({ prepTime: Number(e.target.value) })}
              min="0"
              required
              disabled={isSubmitting}
            />
            <Input
              label={t("recipeForm.cookTime")}
              type="number"
              value={values.cookTime}
              onChange={(e) => updateValues({ cookTime: Number(e.target.value) })}
              min="0"
              required
              disabled={isSubmitting}
            />
            <Input
              label={t("recipeForm.servings")}
              type="number"
              value={values.servings}
              onChange={(e) => updateValues({ servings: Number(e.target.value) })}
              min="1"
              required
              disabled={isSubmitting}
            />
          </div>

          <TextArea
            label={t("recipeForm.description")}
            value={values.description}
            onChange={(e) => updateValues({ description: e.target.value })}
            placeholder={t("recipeForm.descriptionPlaceholder")}
            rows={3}
            disabled={isSubmitting}
          />

          <TextArea
            label={t("recipe.instructions")}
            hint={t("recipeForm.instructionsHint")}
            value={values.instructions}
            onChange={(e) => updateValues({ instructions: e.target.value })}
            rows={6}
            required
            disabled={isSubmitting}
          />

          <div className="space-y-4">
            <AddIngredient
              ingredients={ingredients}
              usedIngredientIds={values.ingredientRows.map((row) => row.ingredientId)}
              onAdd={(row) => updateValues({ ingredientRows: [...values.ingredientRows, row] })}
              onCreated={(ingredient) => setNewIngredients((current) => [...current, ingredient])}
              onPickedChange={setUnfinishedIngredient}
              disabled={isSubmitting}
            />
            <IngredientRows
              rows={values.ingredientRows}
              onChange={(ingredientRows) => updateValues({ ingredientRows })}
              disabled={isSubmitting}
            />
          </div>

          <div className="flex flex-col-reverse sm:flex-row gap-3 pt-4">
            <Button type="button" variant="outline" onClick={onCancel} disabled={isSubmitting}>
              {t("common.cancel")}
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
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
        </div>
      </div>
    </form>
  );
}
