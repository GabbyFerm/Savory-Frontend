import { Trash2 } from "lucide-react";
import { SHORT_UNITS } from "../../utils/units";
import Select from "../common/Select";
import QuantityInput from "./QuantityInput";
import type { IngredientRow } from "./recipeFormValues";

interface IngredientRowsProps {
  rows: IngredientRow[];
  onChange: (rows: IngredientRow[]) => void;
  disabled: boolean;
}

/** The ingredients that are in the recipe, where the amount and unit can be changed */
export default function IngredientRows({ rows, onChange, disabled }: IngredientRowsProps) {
  const updateRow = (ingredientId: string, changes: Partial<IngredientRow>) =>
    onChange(rows.map((row) => (row.ingredientId === ingredientId ? { ...row, ...changes } : row)));

  const removeRow = (ingredientId: string) =>
    onChange(rows.filter((row) => row.ingredientId !== ingredientId));

  if (rows.length === 0) {
    return (
      <p className="text-darkTeal text-center py-8 px-4 border-2 border-dashed border-primary/30 rounded-lg">
        No ingredients yet. Search for the first one above.
      </p>
    );
  }

  return (
    <ul className="space-y-2">
      {rows.map(({ ingredientId, name, quantity, unit }) => (
        <li
          key={ingredientId}
          className="grid grid-cols-[1fr_1fr_auto] sm:grid-cols-[1fr_7rem_8.5rem_auto] items-center gap-2 sm:gap-3 bg-primary/20 rounded-lg p-3 sm:py-2"
        >
          {/* On phones the name gets a line of its own, above the fields */}
          <span className="col-span-3 sm:col-span-1 min-w-0 break-words font-semibold text-darkTeal">
            {name}
          </span>
          <QuantityInput
            aria-label={`Amount of ${name}`}
            value={quantity}
            unit={unit}
            onChange={(newQuantity) => updateRow(ingredientId, { quantity: newQuantity })}
            disabled={disabled}
          />
          <Select
            aria-label={`Unit of ${name}`}
            placeholder="Unit"
            options={SHORT_UNITS}
            value={unit}
            onChange={(e) => updateRow(ingredientId, { unit: e.target.value })}
            disabled={disabled}
          />
          <button
            type="button"
            onClick={() => removeRow(ingredientId)}
            disabled={disabled}
            aria-label={`Remove ${name}`}
            className="p-3 text-red-700 hover:bg-red-50 rounded-lg transition-colors"
          >
            <Trash2 size={20} />
          </button>
        </li>
      ))}
    </ul>
  );
}
