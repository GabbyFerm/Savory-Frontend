import i18n from "../i18n";

/** The units a user can choose. The API accepts these, and saves them in English */
const UNITS = [
  "g",
  "kg",
  "ml",
  "dl",
  "l",
  "tsp",
  "tbsp",
  "cup",
  "oz",
  "lb",
  "pcs",
  "cloves",
  "pinch",
  "to taste",
  "as needed",
] as const;

type Unit = (typeof UNITS)[number];

/** The API can send another unit, for example from before the list existed */
const isUnit = (unit: string): unit is Unit => UNITS.some((knownUnit) => knownUnit === unit);

/** The short name of a unit in the user's language: "tbsp" is "msk" in Swedish */
export const translateUnit = (unit: string) => {
  const savedUnit = unit.toLowerCase();
  return isUnit(savedUnit) ? i18n.t(`units.short.${savedUnit}`) : unit;
};

/** The choices in a list of units, with the whole name or only the short one for narrow fields */
export const getUnitOptions = (length: "short" | "long") =>
  UNITS.map((unit) => ({ value: unit, label: i18n.t(`units.${length}.${unit}`) }));

/** "To taste" and "as needed" say enough on their own, so they never have an amount */
export const hasNoQuantity = (unit: string) => ["to taste", "as needed"].includes(unit);

/** "A pinch" can stand without a number, but "2 pinches" works too */
export const isQuantityOptional = (unit: string) => hasNoQuantity(unit) || unit === "pinch";
