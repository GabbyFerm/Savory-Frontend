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
  return (
    <div>
      <p className="block text-sm font-medium text-dark mb-2">{label}</p>
      <div className="grid grid-cols-6 gap-2">
        {AVATAR_COLORS.map((color) => (
          <button
            key={color}
            type="button"
            onClick={() => onSelect(color)}
            disabled={disabled}
            aria-label={`Avatar color ${color}`}
            aria-pressed={selectedColor === color}
            className={`w-10 h-10 rounded-full transition-transform hover:scale-110 ${
              selectedColor === color ? "ring-4 ring-darkTeal ring-offset-2" : ""
            }`}
            style={{ backgroundColor: color }}
          />
        ))}
      </div>
    </div>
  );
}
