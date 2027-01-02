import { useTranslation } from "react-i18next";
import { Check } from "lucide-react";
import { translateIngredient } from "../../i18n/names";
import type { RecipeIngredient } from "../../types";
import { formatAmount } from "../../utils/formatAmount";
import { hasNoQuantity, translateUnit } from "../../utils/units";

interface IngredientListProps {
  ingredients: RecipeIngredient[];
}

/** The ingredients of a recipe, with the amounts in one column and the names in another.
    The boxes are only for ticking off while you cook, so they are not saved */
export default function IngredientList({ ingredients }: IngredientListProps) {
  const { t } = useTranslation();
  if (ingredients.length === 0) return <p className="text-muted">{t("recipe.noIngredients")}</p>;

  return (
    <ul>
      {ingredients.map(({ ingredientId, ingredientName, quantity, unit }) => {
        const unitName = unit.toLowerCase();

        return (
          <li key={ingredientId} className="border-b border-line">
            <label className="group grid grid-cols-[1.25rem_4.5rem_1fr] items-start gap-3 py-2.5 cursor-pointer">
              <span className="relative mt-[3px] h-5 w-5">
                <input
                  type="checkbox"
                  className="peer appearance-none block h-5 w-5 border-[1.5px] border-control rounded bg-white checked:bg-darkTeal checked:border-darkTeal cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-darkTeal"
                />
                <Check
                  size={14}
                  strokeWidth={3}
                  aria-hidden="true"
                  className="absolute inset-0 m-auto text-white opacity-0 peer-checked:opacity-100 pointer-events-none"
                />
              </span>

              <span className="font-medium text-darkTeal group-has-[:checked]:text-muted">
                {formatAmount(quantity, unitName)}
              </span>

              <span className="min-w-0 break-words group-has-[:checked]:text-muted group-has-[:checked]:line-through">
                {translateIngredient(ingredientName)}
                {/* "Salt, as needed" reads better than "As needed Salt" */}
                {hasNoQuantity(unitName) && `, ${translateUnit(unitName)}`}
              </span>
            </label>
          </li>
        );
      })}
    </ul>
  );
}
