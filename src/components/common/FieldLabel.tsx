interface FieldLabelProps {
  text: string;
  htmlFor?: string;
  required?: boolean;
}

/** The label above a field, with a red star if the field must be filled in */
export default function FieldLabel({ text, htmlFor, required = false }: FieldLabelProps) {
  return (
    <label htmlFor={htmlFor} className="block text-darkTeal font-semibold mb-2">
      {text} {required && <span className="text-red-700">*</span>}
    </label>
  );
}
