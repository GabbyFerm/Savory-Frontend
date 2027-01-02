import { useEffect, useId, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Plus } from "lucide-react";
import { createIngredient } from "../../api/ingredients";
import type { Ingredient } from "../../types";
import { extractErrorMessage } from "../../utils/errorHandler";
import { translateIngredient } from "../../i18n/names";
import { getUnitOptions, hasNoQuantity } from "../../utils/units";
import Button from "../common/Button";
import FieldLabel from "../common/FieldLabel";
import Select from "../common/Select";
import IngredientSearch, { type PickedIngredient } from "./IngredientSearch";
import QuantityInput from "./QuantityInput";
import { findRowError, type IngredientRow } from "./recipeFormValues";

interface AddIngredientProps {
  ingredients: Ingredient[];
  usedIngredientIds: string[];
  onAdd: (row: IngredientRow) => void;
  /** An ingredient that didn't exist before is saved first, and then added to the recipe */
  onCreated: (ingredient: Ingredient) => void;
  /** Tells the form which ingredient is picked but not added yet, so that it isn't forgotten */
  onPickedChange: (name: string | null) => void;
  disabled: boolean;
}

/** One line for adding an ingredient: search, amount, unit and Add. Works with only the keyboard */
export default function AddIngredient({
  ingredients,
  usedIngredientIds,
  onAdd,
  onCreated,
  onPickedChange,
  disabled,
}: AddIngredientProps) {
  const { t } = useTranslation();
  const searchId = useId();
  const errorId = useId();
  const searchRef = useRef<HTMLInputElement>(null);
  const quantityRef = useRef<HTMLInputElement>(null);
  const addButtonRef = useRef<HTMLButtonElement>(null);

  const [picked, setPicked] = useState<PickedIngredient | null>(null);
  const [quantity, setQuantity] = useState("");
  const [unit, setUnit] = useState("");
  const [error, setError] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  // Read out by screen readers, because the new row shows up further down
  const [statusMessage, setStatusMessage] = useState("");
  const [addedCount, setAddedCount] = useState(0);

  // When something has been added, go back to the search field, ready for the next one.
  // An effect runs after the fields are turned on again, and a field that is off can't get focus
  useEffect(() => {
    if (addedCount > 0) searchRef.current?.focus();
  }, [addedCount]);

  // When something is picked, go on to the amount. Without an amount, go to the Add button
  useEffect(() => {
    if (!picked) return;

    const nextField = hasNoQuantity(picked.unit) ? addButtonRef : quantityRef;
    // After a click, the search field takes the focus back once. Waiting one frame lets us go last
    const frame = requestAnimationFrame(() => nextField.current?.focus());
    return () => cancelAnimationFrame(frame);
  }, [picked]);

  const handlePick = (ingredient: PickedIngredient | null) => {
    setPicked(ingredient);
    setUnit(ingredient?.unit ?? "");
    setQuantity("");
    setError("");
    onPickedChange(ingredient?.name ?? null);
  };

  const handleAdd = async () => {
    if (!picked) return;

    const rowError = findRowError({ name: picked.name, quantity, unit });
    if (rowError) {
      setError(rowError);
      return;
    }

    let ingredientId = picked.id;
    if (!ingredientId) {
      setIsSaving(true);
      try {
        const newIngredient = await createIngredient(picked.name, unit);
        onCreated(newIngredient);
        ingredientId = newIngredient.id;
      } catch (createError: unknown) {
        console.error("Failed to create ingredient:", createError);
        setError(extractErrorMessage(createError, t("recipeIngredients.createFailed")));
        return;
      } finally {
        setIsSaving(false);
      }
    }

    onAdd({ ingredientId, name: picked.name, quantity, unit });
    setStatusMessage(t("recipeIngredients.added", { name: translateIngredient(picked.name) }));
    setAddedCount((count) => count + 1);
    handlePick(null);
  };

  const isDisabled = disabled || isSaving;
  const errorProps = { "aria-describedby": error ? errorId : undefined };

  return (
    <div>
      <FieldLabel text={t("recipe.ingredients")} htmlFor={searchId} required />

      {/* One line on larger screens. On phones the search field gets a line of its own */}
      <div className="grid grid-cols-[1fr_1fr_auto] sm:grid-cols-[1fr_7rem_8.5rem_auto] gap-2 sm:gap-3">
        <div className="col-span-3 sm:col-span-1 min-w-0">
          <IngredientSearch
            id={searchId}
            inputRef={searchRef}
            ingredients={ingredients}
            usedIngredientIds={usedIngredientIds}
            picked={picked}
            onPick={handlePick}
            disabled={isDisabled}
          />
        </div>
        <QuantityInput
          ref={quantityRef}
          aria-label={t("recipeIngredients.amount")}
          value={quantity}
          unit={unit}
          onChange={setQuantity}
          onEnter={handleAdd}
          disabled={isDisabled || !picked}
          {...errorProps}
        />
        <Select
          aria-label={t("recipeIngredients.unit")}
          placeholder={t("recipeIngredients.unit")}
          options={getUnitOptions("short")}
          value={unit}
          onChange={(e) => setUnit(e.target.value)}
          disabled={isDisabled || !picked}
          {...errorProps}
        />
        <Button
          ref={addButtonRef}
          type="button"
          onClick={handleAdd}
          disabled={isDisabled || !picked}
          className="flex items-center gap-2 !px-4"
        >
          <Plus size={18} />
          {t("recipeIngredients.add")}
        </Button>
      </div>

      {error && (
        <p id={errorId} role="alert" className="text-red-700 text-sm mt-1">
          {error}
        </p>
      )}
      <p role="status" className="sr-only">
        {statusMessage}
      </p>
    </div>
  );
}
