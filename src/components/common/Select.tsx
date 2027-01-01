import { type SelectHTMLAttributes, useId } from "react";
import FieldLabel from "./FieldLabel";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  /** Shown first, when nothing is selected */
  placeholder: string;
  options: { value: string; label: string }[];
}

export default function Select({ label, placeholder, options, ...props }: SelectProps) {
  const id = useId();

  return (
    <div className="w-full">
      {label && <FieldLabel text={label} htmlFor={id} required={props.required} />}
      <select
        id={id}
        className="w-full px-4 py-3 border border-darkTeal rounded-lg focus:outline-none focus:ring-2 focus:ring-darkTeal bg-white"
        {...props}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
