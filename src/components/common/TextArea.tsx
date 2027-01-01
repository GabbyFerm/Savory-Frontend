import { type TextareaHTMLAttributes, useId } from "react";
import FieldLabel from "./FieldLabel";

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
}

export default function TextArea({ label, ...props }: TextAreaProps) {
  const id = useId();

  return (
    <div>
      <FieldLabel text={label} htmlFor={id} required={props.required} />
      <textarea
        id={id}
        className="w-full px-4 py-3 border border-primary rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
        {...props}
      />
    </div>
  );
}
