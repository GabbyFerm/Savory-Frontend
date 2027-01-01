import { Trash2 } from "lucide-react";
import type { Ingredient } from "../../types";
import Select from "../common/Select";
import { isQuantityOptional, type IngredientRow } from "./recipeFormValues";

interface IngredientRowsProps {
  rows: IngredientRow[];
  ingredients: Ingredient[];
  onChange: (rows: IngredientRow[]) => void;
  disabled: boolean;
}

/** The ingredients of a recipe, with one row for each ingredient and its quantity */
export default function IngredientRows({
  rows,
  ingredients,
  onChange,
  disabled,
}: IngredientRowsProps) {
  const updateRow = (rowId: string, changes: Partial<IngredientRow>) =>
    onChange(rows.map((row) => (row.rowId === rowId ? { ...row, ...changes } : row)));

  const removeRow = (rowId: string) => onChange(rows.filter((row) => row.rowId !== rowId));

  if (rows.length === 0) {
    return (
      <p className="text-darkTeal/60 text-center py-8 border-2 border-dashed border-primary/30 rounded-lg">
        No ingredients added yet. Click "Add to Recipe" to get started!
      </p>
    );
  }

  const options = ingredients.map(({ id, name, unit }) => ({
    value: id,
    label: `${name} (${unit})`,
  }));

  return (
    <div className="space-y-6">
      {rows.map((row) => {
        const isOptional = isQuantityOptional(
          ingredients.find(({ id }) => id === row.ingredientId)
        );

        return (
          <div key={row.rowId} className="flex gap-3 items-end pb-2">
            <Select
              aria-label="Ingredient"
              placeholder="Select ingredient"
              options={options}
              value={row.ingredientId}
              onChange={(e) => updateRow(row.rowId, { ingredientId: e.target.value })}
              required
              disabled={disabled}
            />

            <div className="w-32 flex-shrink-0 relative">
              <input
                type="number"
                aria-label="Quantity"
                value={row.quantity}
                onChange={(e) => updateRow(row.rowId, { quantity: Number(e.target.value) })}
                min="0"
                step="0.1"
                required={!isOptional}
                disabled={disabled}
                className={`w-full px-4 py-3 border border-primary rounded-lg focus:outline-none focus:ring-2 focus:ring-primary ${
                  isOptional ? "bg-gray-50" : ""
                }`}
              />
              {isOptional && (
                <span className="absolute -bottom-5 left-0 text-xs text-darkTeal/60 italic whitespace-nowrap">
                  (optional)
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={() => removeRow(row.rowId)}
              disabled={disabled}
              aria-label="Remove ingredient"
              className="p-3 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
            >
              <Trash2 size={20} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
