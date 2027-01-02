import i18n, { type ParseKeys } from "i18next";
import { initReactI18next } from "react-i18next";
import en, { type Translations } from "./locales/en";
import sv from "./locales/sv";

export type Language = "en" | "sv";

/** The key of a text, such as "menu.logOut" */
export type TextKey = ParseKeys;

const STORAGE_KEY = "language";
const DEFAULT_LANGUAGE: Language = "en";

const isLanguage = (value: string | null): value is Language => value === "en" || value === "sv";

/** The first of the languages in the browser's settings that we have. "sv-SE" counts as "sv" */
const getBrowserLanguage = () =>
  navigator.languages.map((language) => language.split("-")[0]).find(isLanguage);

/** The language that the user chose last time, or else the one that the browser uses */
const getStartLanguage = (): Language => {
  const saved = localStorage.getItem(STORAGE_KEY);
  return isLanguage(saved) ? saved : (getBrowserLanguage() ?? DEFAULT_LANGUAGE);
};

// Tells screen readers and the browser which language the page is in
i18n.on("languageChanged", (language) => {
  document.documentElement.lang = language;
});

i18n.use(initReactI18next).init({
  resources: { en: { translation: en }, sv: { translation: sv } },
  lng: getStartLanguage(),
  fallbackLng: DEFAULT_LANGUAGE,
  // React already makes values such as user names safe to show
  interpolation: { escapeValue: false },
});

/** Shows the site in another language, and remembers it for the next visit */
export const changeLanguage = (language: Language) => {
  localStorage.setItem(STORAGE_KEY, language);
  return i18n.changeLanguage(language);
};

// Makes TypeScript check that every key used in t("...") really exists
declare module "i18next" {
  interface CustomTypeOptions {
    resources: { translation: Translations };
  }
}

export default i18n;
