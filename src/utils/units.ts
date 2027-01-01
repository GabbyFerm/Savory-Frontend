/** The units a user can choose. The values must be units that the API accepts */
export const UNITS = [
  { value: "g", label: "Grams (g)" },
  { value: "kg", label: "Kilograms (kg)" },
  { value: "ml", label: "Milliliters (ml)" },
  { value: "dl", label: "Deciliters (dl)" },
  { value: "l", label: "Liters (l)" },
  { value: "tsp", label: "Teaspoon (tsp)" },
  { value: "tbsp", label: "Tablespoon (tbsp)" },
  { value: "cup", label: "Cup" },
  { value: "oz", label: "Ounces (oz)" },
  { value: "lb", label: "Pounds (lb)" },
  { value: "pcs", label: "Pieces (pcs)" },
  { value: "cloves", label: "Cloves" },
  { value: "pinch", label: "Pinch" },
  { value: "to taste", label: "To taste" },
  { value: "as needed", label: "As needed" },
];

/** The same units with only the short name, for narrow fields */
export const SHORT_UNITS = UNITS.map(({ value }) => ({ value, label: value }));

/** "To taste" and "as needed" say enough on their own, so they never have an amount */
export const hasNoQuantity = (unit: string) => ["to taste", "as needed"].includes(unit);

/** "A pinch" can stand without a number, but "2 pinches" works too */
export const isQuantityOptional = (unit: string) => hasNoQuantity(unit) || unit === "pinch";
