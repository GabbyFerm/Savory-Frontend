import { type SelectHTMLAttributes, useId } from "react";
import FieldLabel from "./FieldLabel";
import { FIELD_CLASS } from "./fieldClass";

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
      <select id={id} className={FIELD_CLASS} {...props}>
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
