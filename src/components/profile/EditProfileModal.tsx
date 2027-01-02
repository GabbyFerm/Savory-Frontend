import { useState } from "react";
import { useTranslation } from "react-i18next";
import Input from "../common/Input";
import Button from "../common/Button";
import AvatarColorPicker from "../common/AvatarColorPicker";
import Modal from "../common/Modal";
import Avatar from "../common/Avatar";

interface EditProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUserName: string;
  currentEmail: string;
  currentAvatarColor: string;
  onSave: (userName: string, email: string, avatarColor: string) => Promise<void>;
}

export default function EditProfileModal({
  isOpen,
  onClose,
  currentUserName,
  currentEmail,
  currentAvatarColor,
  onSave,
}: EditProfileModalProps) {
  const { t } = useTranslation();
  const [userName, setUserName] = useState(currentUserName);
  const [email, setEmail] = useState(currentEmail);
  const [avatarColor, setAvatarColor] = useState(currentAvatarColor);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({ userName: "", email: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    setErrors({ userName: "", email: "" });
    let hasError = false;

    if (!userName || userName.length < 3) {
      setErrors((prev) => ({
        ...prev,
        userName: t("auth.register.userNameTooShort"),
      }));
      hasError = true;
    }

    if (!email) {
      setErrors((prev) => ({ ...prev, email: t("auth.emailRequired") }));
      hasError = true;
    }

    if (hasError) return;

    setIsLoading(true);
    try {
      await onSave(userName, email, avatarColor);
      onClose();
    } catch (error) {
      console.error("Failed to update profile:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    if (!isLoading) {
      setUserName(currentUserName);
      setEmail(currentEmail);
      setAvatarColor(currentAvatarColor);
      setErrors({ userName: "", email: "" });
      onClose();
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={t("myProfile.update.title")}
      isBusy={isLoading}
    >
      {/* Avatar Preview */}
      <div className="flex justify-center mb-6">
        <Avatar
          userName={userName || t("myProfile.update.unknownUser")}
          avatarColor={avatarColor}
          size="xl"
        />
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          type="text"
          label={t("auth.register.userName")}
          autoComplete="username"
          placeholder={t("myProfile.update.userNamePlaceholder")}
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          error={errors.userName}
          disabled={isLoading}
        />

        <Input
          type="email"
          label={t("auth.email")}
          autoComplete="email"
          placeholder={t("auth.emailPlaceholder")}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
          disabled={isLoading}
        />

        <AvatarColorPicker
          label={t("myProfile.update.color")}
          selectedColor={avatarColor}
          onSelect={setAvatarColor}
          disabled={isLoading}
        />

        <div className="flex gap-3 pt-4">
          <Button
            type="button"
            variant="outline"
            onClick={handleClose}
            disabled={isLoading}
            fullWidth
          >
            {t("common.cancel")}
          </Button>
          <Button type="submit" disabled={isLoading} fullWidth>
            {isLoading ? t("common.saving") : t("myProfile.update.submit")}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
