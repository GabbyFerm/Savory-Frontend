import type { Ingredient, Recipe, RecipeRequest } from "../../types";

/** One ingredient row in the form. The row id is only used by React, never by the API */
export interface IngredientRow {
  rowId: string;
  ingredientId: string;
  quantity: number;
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

export const createIngredientRow = (ingredientId = "", quantity = 0): IngredientRow => ({
  rowId: `${Date.now()}-${Math.random()}`,
  ingredientId,
  quantity,
});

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
    recipe?.ingredients.map((ingredient) =>
      createIngredientRow(ingredient.ingredientId, ingredient.quantity)
    ) ?? [],
});

/** Salt "to taste" or "a pinch" of something doesn't need a quantity */
export const isQuantityOptional = (ingredient?: Ingredient) =>
  ["to taste", "pinch"].includes(ingredient?.unit.toLowerCase() ?? "");

/** Returns a message about the first thing that is wrong, or null if the form can be saved */
export const findFormError = (
  values: RecipeFormValues,
  ingredients: Ingredient[]
): string | null => {
  if (!values.title.trim()) return "Please enter a recipe title";
  if (!values.categoryId) return "Please select a category";
  if (values.ingredientRows.length === 0) return "Please add at least one ingredient";

  for (const row of values.ingredientRows) {
    if (!row.ingredientId) return "Please select an ingredient for all rows";
    if (row.quantity < 0) return "Quantity cannot be negative";

    const ingredient = ingredients.find(({ id }) => id === row.ingredientId);
    if (ingredient && !isQuantityOptional(ingredient) && row.quantity === 0) {
      return `Please enter a quantity for ${ingredient.name}`;
    }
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
  ingredients: values.ingredientRows.map(({ ingredientId, quantity }) => ({
    ingredientId,
    quantity,
  })),
});
