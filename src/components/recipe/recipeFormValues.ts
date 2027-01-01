import type { Recipe, RecipeRequest } from "../../types";
import { hasNoQuantity, isQuantityOptional } from "../../utils/units";

/** One ingredient in the recipe. The amount is text, so that the field can be empty */
export interface IngredientRow {
  ingredientId: string;
  name: string;
  quantity: string;
  unit: string;
}

/** Everything the user can fill in, except the image */
export interface RecipeFormValues {
  title: string;
  description: string;
  instructions: string;
  prepTime: number;
  cookTime: number;
  servings: number;
  categoryId: string;
  ingredientRows: IngredientRow[];
}

/** Fills the form from a saved recipe, or gives an empty form for a new one */
export const getInitialValues = (recipe?: Recipe): RecipeFormValues => ({
  title: recipe?.title ?? "",
  description: recipe?.description ?? "",
  instructions: recipe?.instructions ?? "",
  prepTime: recipe?.prepTime ?? 0,
  cookTime: recipe?.cookTime ?? 0,
  servings: recipe?.servings ?? 1,
  categoryId: recipe?.categoryId ?? "",
  ingredientRows:
    recipe?.ingredients.map(({ ingredientId, ingredientName, quantity, unit }) => ({
      ingredientId,
      name: ingredientName,
      // 0 means that no amount was filled in
      quantity: quantity === 0 ? "" : String(quantity),
      unit: unit.toLowerCase(),
    })) ?? [],
});

/** Returns what is wrong with one ingredient, or null if it is fine */
export const findRowError = ({
  name,
  quantity,
  unit,
}: Pick<IngredientRow, "name" | "quantity" | "unit">): string | null => {
  if (!unit) return `Please choose a unit for ${name}`;
  if (Number(quantity) < 0) return "The amount cannot be negative";
  if (!isQuantityOptional(unit) && Number(quantity) === 0) {
    return `Please enter an amount for ${name}`;
  }

  return null;
};

/** Returns a message about the first thing that is wrong, or null if the form can be saved */
export const findFormError = (values: RecipeFormValues): string | null => {
  if (!values.title.trim()) return "Please enter a recipe title";
  if (!values.categoryId) return "Please select a category";
  if (values.ingredientRows.length === 0) return "Please add at least one ingredient";

  for (const row of values.ingredientRows) {
    const rowError = findRowError(row);
    if (rowError) return rowError;
  }

  return null;
};

/** Turns the form into what the API expects */
export const toRecipeRequest = (values: RecipeFormValues): RecipeRequest => ({
  title: values.title.trim(),
  description: values.description.trim(),
  instructions: values.instructions.trim(),
  prepTime: values.prepTime,
  cookTime: values.cookTime,
  servings: values.servings,
  categoryId: values.categoryId,
  ingredients: values.ingredientRows.map(({ ingredientId, quantity, unit }) => ({
    ingredientId,
    quantity: hasNoQuantity(unit) ? 0 : Number(quantity),
    unit,
  })),
});
