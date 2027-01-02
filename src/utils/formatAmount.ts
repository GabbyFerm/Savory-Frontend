import i18n from "../i18n";
import { hasNoQuantity, translateUnit } from "./units";

const FRACTIONS: Record<string, string> = {
  "0.25": "¼",
  "0.33": "⅓",
  "0.5": "½",
  "0.67": "⅔",
  "0.75": "¾",
};

/** Nobody writes "½ g", so these units keep their decimals */
const DECIMAL_UNITS = ["g", "kg", "ml"];

/** Writes decimals the way the language does: 1.5 in English and 1,5 in Swedish */
const formatDecimals = (value: number) =>
  value.toLocaleString(i18n.language, { maximumFractionDigits: 2, useGrouping: false });

/** Writes a number the way a cookbook does: 0.5 becomes ½ and 1.5 becomes 1½ */
const formatNumber = (quantity: number, unit: string) => {
  const rounded = Math.round(quantity * 100) / 100;
  if (DECIMAL_UNITS.includes(unit)) return formatDecimals(rounded);

  const whole = Math.floor(rounded);
  const fraction = FRACTIONS[String(Math.round((rounded - whole) * 100) / 100)];
  if (!fraction) return formatDecimals(rounded);

  return whole > 0 ? `${whole}${fraction}` : fraction;
};

/** The unit after a number. Some units get another name when there is more than one */
const getUnitName = (quantity: number, unit: string) => {
  // "½ cup" and "1 cup", but "1½ cups"
  const count = quantity > 1 ? 2 : 1;

  if (unit === "cup" || unit === "cloves" || unit === "pinch") {
    return i18n.t(`units.counted.${unit}`, { count });
  }

  return translateUnit(unit);
};

/** The amount before an ingredient, such as "80 g" or "½ cup". Empty for "as needed" */
export const formatAmount = (quantity: number, unit: string) => {
  if (hasNoQuantity(unit)) return "";
  if (unit === "pinch" && quantity <= 1) return i18n.t("units.onePinch");
  if (!quantity) return "";

  return `${formatNumber(quantity, unit)} ${getUnitName(quantity, unit)}`;
};
