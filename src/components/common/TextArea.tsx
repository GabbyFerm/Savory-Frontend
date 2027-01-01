import { type TextareaHTMLAttributes, useId } from "react";
import FieldLabel from "./FieldLabel";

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
        className="w-full px-4 py-3 border border-darkTeal rounded-lg focus:outline-none focus:ring-2 focus:ring-darkTeal resize-none"
        {...props}
      />
    </div>
  );
}
