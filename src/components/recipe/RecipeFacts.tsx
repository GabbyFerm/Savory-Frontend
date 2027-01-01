import type { Recipe } from "../../types";
import { formatMinutes } from "../../utils/formatMinutes";
import FactList from "../common/FactList";

/** The times and servings of a recipe */
export default function RecipeFacts({ recipe }: { recipe: Recipe }) {
  const { prepTime, cookTime, servings } = recipe;
  const hasBothTimes = prepTime > 0 && cookTime > 0;

  // A time of 0 means that the user didn't fill it in, so it is left out
  const facts = [
    { label: "Prep", value: formatMinutes(prepTime) },
    { label: "Cook", value: formatMinutes(cookTime) },
    { label: "Total", value: hasBothTimes ? formatMinutes(prepTime + cookTime) : "" },
    { label: "Serves", value: servings },
  ].filter(({ value }) => value);

  return <FactList facts={facts} />;
}
