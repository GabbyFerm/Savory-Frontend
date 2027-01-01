import type { Recipe } from "../../types";
import { formatMinutes } from "../../utils/formatMinutes";

/** The times and servings of a recipe, in one row. Thin lines separate them when there is room */
export default function RecipeFacts({ recipe }: { recipe: Recipe }) {
  const { prepTime, cookTime, servings } = recipe;

  // A time of 0 means that the user didn't fill it in, so it is left out
  const facts = [
    { label: "Prep", value: prepTime > 0 && formatMinutes(prepTime) },
    { label: "Cook", value: cookTime > 0 && formatMinutes(cookTime) },
    { label: "Total", value: prepTime > 0 && cookTime > 0 && formatMinutes(prepTime + cookTime) },
    { label: "Serves", value: servings > 0 && servings },
  ].filter(({ value }) => value);

  return (
    <dl className="flex flex-wrap gap-x-5 gap-y-3 sm:gap-x-0 sm:divide-x divide-line">
      {facts.map(({ label, value }) => (
        <div key={label} className="sm:px-6 sm:first:pl-0">
          <dt className="text-sm text-muted">{label}</dt>
          <dd className="text-lg font-semibold whitespace-nowrap">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
