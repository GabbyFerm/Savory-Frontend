import { useId } from "react";
import { AVATAR_COLORS } from "../../utils/avatarColors";

interface AvatarColorPickerProps {
  label: string;
  selectedColor: string;
  onSelect: (color: string) => void;
  disabled?: boolean;
}

export default function AvatarColorPicker({
  label,
  selectedColor,
  onSelect,
  disabled = false,
}: AvatarColorPickerProps) {
  const labelId = useId();

  return (
    <div role="group" aria-labelledby={labelId}>
      <p id={labelId} className="block text-sm font-medium text-dark mb-2">
        {label}
      </p>
      <div className="grid grid-cols-6 gap-2">
        {AVATAR_COLORS.map(({ value, name }) => (
          <button
            key={value}
            type="button"
            onClick={() => onSelect(value)}
            disabled={disabled}
            aria-label={name}
            aria-pressed={selectedColor === value}
            className={`w-10 h-10 rounded-full transition-transform hover:scale-110 ${
              selectedColor === value ? "ring-4 ring-darkTeal ring-offset-2" : ""
            }`}
            style={{ backgroundColor: value }}
          />
        ))}
      </div>
    </div>
  );
}
