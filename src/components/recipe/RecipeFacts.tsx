import { useTranslation } from "react-i18next";
import type { Recipe } from "../../types";
import { formatMinutes } from "../../utils/formatMinutes";
import FactList from "../common/FactList";

/** The times and servings of a recipe */
export default function RecipeFacts({ recipe }: { recipe: Recipe }) {
  const { t } = useTranslation();
  const { prepTime, cookTime, servings } = recipe;
  const hasBothTimes = prepTime > 0 && cookTime > 0;

  // A time of 0 means that the user didn't fill it in, so it is left out
  const facts = [
    { label: t("recipe.prep"), value: formatMinutes(prepTime) },
    { label: t("recipe.cook"), value: formatMinutes(cookTime) },
    { label: t("recipe.total"), value: hasBothTimes ? formatMinutes(prepTime + cookTime) : "" },
    { label: t("recipe.serves"), value: servings },
  ].filter(({ value }) => value);

  return <FactList facts={facts} />;
}
