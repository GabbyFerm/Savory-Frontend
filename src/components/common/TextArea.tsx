import { type TextareaHTMLAttributes, useId } from "react";
import FieldLabel from "./FieldLabel";
import { FIELD_CLASS } from "./fieldClass";

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  /** A short help text below the label */
  hint?: string;
}

export default function TextArea({ label, hint, ...props }: TextAreaProps) {
  const id = useId();
  const hintId = `${id}-hint`;

  return (
    <div>
      <FieldLabel text={label} htmlFor={id} required={props.required} />
      {hint && (
        <p id={hintId} className="text-sm text-muted -mt-1 mb-2">
          {hint}
        </p>
      )}
      <textarea
        id={id}
        aria-describedby={hint ? hintId : undefined}
        className={FIELD_CLASS}
        {...props}
      />
    </div>
  );
}
