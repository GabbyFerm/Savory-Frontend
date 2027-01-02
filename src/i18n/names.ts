import i18n, { type TextKey } from "./index";
import en from "./locales/en";

/**
 * Categories and shared ingredients have English names in the database. These functions find the
 * name in the user's language. Ingredients that users have made are shown just as they wrote them.
 */
const translateName = (group: "categoryNames" | "ingredientNames", name: string) =>
  // hasOwn, because a user can name an ingredient anything, also something that all objects have
  Object.hasOwn(en[group], name) ? String(i18n.t(`${group}.${name}` as TextKey)) : name;

export const translateCategory = (name: string) => translateName("categoryNames", name);

export const translateIngredient = (name: string) => translateName("ingredientNames", name);

/** Finds the database names of shared ingredients: "lök" gives ["Onion"] when the language is Swedish */
export const findIngredientsByTranslatedName = (searchTerm: string) => {
  const searchText = searchTerm.trim().toLowerCase();
  if (!searchText) return [];

  return Object.keys(en.ingredientNames).filter((name) => {
    const translatedName = translateIngredient(name);
    // The API finds names that are the same in both languages by itself
    return translatedName !== name && translatedName.toLowerCase().includes(searchText);
  });
};
