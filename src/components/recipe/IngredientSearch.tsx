import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Combobox,
  ComboboxButton,
  ComboboxInput,
  ComboboxOption,
  ComboboxOptions,
} from "@headlessui/react";
import { ChevronDown, Plus } from "lucide-react";
import type { Ingredient } from "../../types";
import { FIELD_CLASS } from "../common/fieldClass";

/** What the user picked. A new ingredient has no id until it is saved */
export interface PickedIngredient {
  id: string | null;
  name: string;
  unit: string;
}

interface IngredientSearchProps {
  /** The id of the field, so that a label outside can belong to it */
  id: string;
  inputRef: React.Ref<HTMLInputElement>;
  ingredients: Ingredient[];
  /** These can't be picked again */
  usedIngredientIds: string[];
  picked: PickedIngredient | null;
  onPick: (ingredient: PickedIngredient | null) => void;
  disabled: boolean;
}

const OPTION_CLASS =
  "flex justify-between gap-4 px-4 py-3 cursor-pointer data-[focus]:bg-darkTeal data-[focus]:text-light data-[disabled]:cursor-not-allowed data-[disabled]:italic";

/** Finds the ingredients that match, with names that start with the text first */
const findMatches = (ingredients: Ingredient[], searchText: string) => {
  const startsWithText = ({ name }: Ingredient) => name.toLowerCase().startsWith(searchText);

  return ingredients
    .filter(({ name }) => name.toLowerCase().includes(searchText))
    .sort(
      (a, b) =>
        Number(startsWithText(b)) - Number(startsWithText(a)) || a.name.localeCompare(b.name)
    );
};

/**
 * A search field with a list of matching ingredients, and a choice to make a new one.
 * Combobox from Headless UI handles the arrow keys and tells screen readers what happens
 */
export default function IngredientSearch({
  id,
  inputRef,
  ingredients,
  usedIngredientIds,
  picked,
  onPick,
  disabled,
}: IngredientSearchProps) {
  const { t } = useTranslation();
  const [query, setQuery] = useState("");

  const newName = query.trim();
  const searchText = newName.toLowerCase();
  const matches = findMatches(ingredients, searchText);
  const nameExists = ingredients.some(({ name }) => name.toLowerCase() === searchText);

  return (
    <Combobox
      value={picked}
      onChange={onPick}
      onClose={() => setQuery("")}
      by={(a, b) => a?.id === b?.id && a?.name === b?.name}
      disabled={disabled}
    >
      <div className="relative">
        <ComboboxInput
          ref={inputRef}
          id={id}
          displayValue={(ingredient: PickedIngredient | null) => ingredient?.name ?? ""}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t("recipeIngredients.searchPlaceholder")}
          maxLength={100}
          autoComplete="off"
          className={`${FIELD_CLASS} pr-12`}
        />
        <ComboboxButton
          aria-label={t("recipeIngredients.showAll")}
          className="absolute right-1 top-1/2 -translate-y-1/2 p-2 text-darkTeal"
        >
          <ChevronDown size={20} />
        </ComboboxButton>

        <ComboboxOptions
          modal={false}
          className="absolute z-20 mt-1 w-full max-h-72 overflow-y-auto bg-white border border-line rounded-lg shadow-lg"
        >
          {matches.map(({ id: ingredientId, name, unit }) => {
            const isUsed = usedIngredientIds.includes(ingredientId);

            return (
              <ComboboxOption
                key={ingredientId}
                value={{ id: ingredientId, name, unit: unit.toLowerCase() }}
                disabled={isUsed}
                className={OPTION_CLASS}
              >
                <span className="min-w-0 break-words">{name}</span>
                <span className="flex-shrink-0">
                  {isUsed ? t("recipeIngredients.alreadyAdded") : unit}
                </span>
              </ComboboxOption>
            );
          })}

          {/* Only when no ingredient already has exactly this name */}
          {newName && !nameExists && (
            <ComboboxOption
              value={{ id: null, name: newName, unit: "" }}
              className={`${OPTION_CLASS} text-darkTeal font-semibold border-t border-line`}
            >
              <span className="flex items-center gap-2 min-w-0 break-words">
                <Plus size={16} className="flex-shrink-0" />
                {t("recipeIngredients.create", { name: newName })}
              </span>
            </ComboboxOption>
          )}
        </ComboboxOptions>
      </div>
    </Combobox>
  );
}
