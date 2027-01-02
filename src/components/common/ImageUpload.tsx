import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Upload, X } from "lucide-react";

interface ImageUploadProps {
  /** The id of the file field, so that a label outside can belong to it */
  id: string;
  currentImage?: string | null;
  onImageSelect: (file: File) => void;
  onImageRemove?: () => void;
  maxSizeMB?: number;
  disabled?: boolean;
}

export default function ImageUpload({
  id,
  currentImage,
  onImageSelect,
  onImageRemove,
  maxSizeMB = 5,
  disabled = false,
}: ImageUploadProps) {
  const { t } = useTranslation();
  const [preview, setPreview] = useState<string | null>(currentImage || null);
  const [error, setError] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const errorId = `${id}-error`;

  const allowedTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
  const maxSizeBytes = maxSizeMB * 1024 * 1024;

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setError("");

    // Validate file type
    if (!allowedTypes.includes(file.type)) {
      setError(t("imageUpload.wrongType"));
      return;
    }

    // Validate file size
    if (file.size > maxSizeBytes) {
      setError(t("imageUpload.tooLarge", { maxSize: maxSizeMB }));
      return;
    }

    // Create preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result as string);
    };
    reader.readAsDataURL(file);

    // Notify parent
    onImageSelect(file);
  };

  const handleRemove = () => {
    setPreview(null);
    setError("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    // The button that was clicked disappears, so move the focus to the field
    fileInputRef.current?.focus();
    onImageRemove?.();
  };

  return (
    <div className="relative w-full">
      {/* Hidden for the eye, but the keyboard and screen readers can still use it.
          "peer" lets the box below show a ring when this field has the focus */}
      <input
        id={id}
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/jpg,image/png,image/webp"
        onChange={handleFileSelect}
        aria-describedby={error ? errorId : undefined}
        className="sr-only peer"
        disabled={disabled}
      />

      {preview ? (
        /* Image Preview */
        <div className="relative w-full h-64 lg:h-72 rounded-lg overflow-hidden peer-focus-visible:ring-4 peer-focus-visible:ring-darkTeal">
          <img
            src={preview}
            alt={t("imageUpload.preview")}
            className="w-full h-full object-cover"
          />
          {!disabled && (
            <button
              type="button"
              onClick={handleRemove}
              aria-label={t("imageUpload.remove")}
              className="absolute top-2 right-2 bg-red-600 hover:bg-red-700 text-white p-2 rounded-full transition-colors shadow-lg"
            >
              <X size={20} />
            </button>
          )}
        </div>
      ) : (
        /* Upload area. It is the label of the file field, so a click on it opens the file window */
        <label
          htmlFor={id}
          className={`w-full h-64 lg:h-72 border border-dashed border-control rounded-lg flex flex-col items-center justify-center transition-colors peer-focus-visible:ring-4 peer-focus-visible:ring-darkTeal ${
            disabled
              ? "bg-gray-100 cursor-not-allowed"
              : "bg-white hover:bg-darkTeal/5 cursor-pointer"
          }`}
        >
          <Upload size={26} aria-hidden="true" className="text-darkTeal mb-3" />
          <span className="font-medium">{t("imageUpload.choose")}</span>
          <span className="text-muted text-sm mt-1">
            {t("imageUpload.allowedFiles", { maxSize: maxSizeMB })}
          </span>
        </label>
      )}

      {error && (
        <p id={errorId} role="alert" className="text-red-700 text-sm mt-2">
          {error}
        </p>
      )}
    </div>
  );
}
