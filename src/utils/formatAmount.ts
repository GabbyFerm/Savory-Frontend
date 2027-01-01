import { hasNoQuantity } from "./units";

const FRACTIONS: Record<string, string> = {
  "0.25": "¼",
  "0.33": "⅓",
  "0.5": "½",
  "0.67": "⅔",
  "0.75": "¾",
};

/** Nobody writes "½ g", so these units keep their decimals */
const DECIMAL_UNITS = ["g", "kg", "ml"];

/** The units that get another name when there is more than one */
const PLURAL_UNITS: Record<string, string> = { cup: "cups", pinch: "pinches" };

/** Writes a number the way a cookbook does: 0.5 becomes ½ and 1.5 becomes 1½ */
const formatNumber = (quantity: number, unit: string) => {
  const rounded = Math.round(quantity * 100) / 100;
  if (DECIMAL_UNITS.includes(unit)) return String(rounded);

  const whole = Math.floor(rounded);
  const fraction = FRACTIONS[String(Math.round((rounded - whole) * 100) / 100)];
  if (!fraction) return String(rounded);

  return whole > 0 ? `${whole}${fraction}` : fraction;
};

/** The amount before an ingredient, such as "80 g" or "½ cup". Empty for "as needed" */
export const formatAmount = (quantity: number, unit: string) => {
  if (hasNoQuantity(unit)) return "";
  if (unit === "pinch" && quantity <= 1) return "A pinch";
  if (unit === "cloves" && quantity === 1) return "1 clove";
  if (!quantity) return "";

  const unitName = quantity > 1 ? (PLURAL_UNITS[unit] ?? unit) : unit;
  return `${formatNumber(quantity, unit)} ${unitName}`;
};
