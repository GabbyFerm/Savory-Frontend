import type { InputHTMLAttributes } from "react";
import { useTranslation } from "react-i18next";
import { hasNoQuantity } from "../../utils/units";
import { FIELD_CLASS } from "../common/fieldClass";

interface QuantityInputProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "value" | "onChange"
> {
  value: string;
  unit: string;
  onChange: (quantity: string) => void;
  onEnter?: () => void;
  ref?: React.Ref<HTMLInputElement>;
}

/** The amount of an ingredient. It is turned off for units such as "as needed" */
export default function QuantityInput({
  value,
  unit,
  onChange,
  onEnter,
  disabled,
  ...props
}: QuantityInputProps) {
  const { t } = useTranslation();
  const isTurnedOff = hasNoQuantity(unit);

  // Enter would otherwise save the whole recipe
  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key !== "Enter") return;
    event.preventDefault();
    onEnter?.();
  };

  return (
    <input
      type="number"
      inputMode="decimal"
      min="0"
      step="any"
      value={isTurnedOff ? "" : value}
      placeholder={isTurnedOff ? "–" : t("recipeIngredients.amount")}
      onChange={(e) => onChange(e.target.value)}
      onKeyDown={handleKeyDown}
      disabled={disabled || isTurnedOff}
      className={`${FIELD_CLASS} !px-3`}
      {...props}
    />
  );
}
