import { type InputHTMLAttributes, forwardRef, useId, useState } from "react";
import { useTranslation } from "react-i18next";
import { Eye, EyeOff } from "lucide-react";
import FieldLabel from "./FieldLabel";
import { FIELD_CLASS } from "./fieldClass";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className = "", type, id, ...props }, ref) => {
    const { t } = useTranslation();

    // The label and the error message need the field's id, so that a screen reader reads them with the field
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const errorId = `${inputId}-error`;

    const [showPassword, setShowPassword] = useState(false);

    // Determine if this is a password field
    const isPasswordField = type === "password";

    // Use 'text' when showing password, otherwise use the provided type
    const inputType = isPasswordField && showPassword ? "text" : type;

    return (
      <div className="w-full">
        {label && <FieldLabel text={label} htmlFor={inputId} required={props.required} />}
        <div className="relative">
          <input
            ref={ref}
            id={inputId}
            type={inputType}
            className={`${FIELD_CLASS} ${
              error ? "border-red-700" : ""
            } ${isPasswordField ? "pr-12" : ""} ${className}`}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? errorId : undefined}
            {...props}
          />
          {isPasswordField && (
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? t("auth.hidePassword") : t("auth.showPassword")}
              className="absolute right-1 top-1/2 -translate-y-1/2 p-2 rounded text-muted hover:text-ink transition"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          )}
        </div>
        {error && (
          <p id={errorId} role="alert" className="text-red-700 text-sm mt-1">
            {error}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

export default Input;
