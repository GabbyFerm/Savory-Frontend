import { useTranslation } from "react-i18next";
import { Trash2 } from "lucide-react";
import { translateIngredient } from "../../i18n/names";
import { getUnitOptions } from "../../utils/units";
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
  const { t } = useTranslation();
  const updateRow = (ingredientId: string, changes: Partial<IngredientRow>) =>
    onChange(rows.map((row) => (row.ingredientId === ingredientId ? { ...row, ...changes } : row)));

  const removeRow = (ingredientId: string) =>
    onChange(rows.filter((row) => row.ingredientId !== ingredientId));

  const unitOptions = getUnitOptions("short");

  if (rows.length === 0) {
    return <p className="text-muted">{t("recipeIngredients.empty")}</p>;
  }

  return (
    <ul className="border-t border-line">
      {rows.map(({ ingredientId, name: savedName, quantity, unit }) => {
        const name = translateIngredient(savedName);

        return (
          <li
            key={ingredientId}
            className="grid grid-cols-[1fr_1fr_auto] sm:grid-cols-[1fr_7rem_8.5rem_auto] items-center gap-2 sm:gap-3 py-3 border-b border-line"
          >
            {/* On phones the name gets a line of its own, above the fields */}
            <span className="col-span-3 sm:col-span-1 min-w-0 break-words font-medium">{name}</span>
            <QuantityInput
              aria-label={t("recipeIngredients.amountOf", { name })}
              value={quantity}
              unit={unit}
              onChange={(newQuantity) => updateRow(ingredientId, { quantity: newQuantity })}
              disabled={disabled}
            />
            <Select
              aria-label={t("recipeIngredients.unitOf", { name })}
              placeholder={t("recipeIngredients.unit")}
              options={unitOptions}
              value={unit}
              onChange={(e) => updateRow(ingredientId, { unit: e.target.value })}
              disabled={disabled}
            />
            <button
              type="button"
              onClick={() => removeRow(ingredientId)}
              disabled={disabled}
              aria-label={t("recipeIngredients.remove", { name })}
              className="p-3 text-red-700 hover:bg-red-50 rounded-lg transition-colors"
            >
              <Trash2 size={20} />
            </button>
          </li>
        );
      })}
    </ul>
  );
}
