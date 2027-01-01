import type { InputHTMLAttributes } from "react";
import { hasNoQuantity } from "../../utils/units";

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
      placeholder={isTurnedOff ? "–" : "Amount"}
      onChange={(e) => onChange(e.target.value)}
      onKeyDown={handleKeyDown}
      disabled={disabled || isTurnedOff}
      className="w-full px-3 py-3 border border-darkTeal rounded-lg focus:outline-none focus:ring-2 focus:ring-darkTeal disabled:bg-gray-100"
      {...props}
    />
  );
}
