import { useState } from "react";
import { useTranslation } from "react-i18next";
import Input from "../common/Input";
import Button from "../common/Button";
import Modal from "../common/Modal";

interface ChangePasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (currentPassword: string, newPassword: string, confirmPassword: string) => Promise<void>;
}

export default function ChangePasswordModal({ isOpen, onClose, onSave }: ChangePasswordModalProps) {
  const { t } = useTranslation();
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    setErrors({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
    let hasError = false;

    if (!currentPassword) {
      setErrors((prev) => ({
        ...prev,
        currentPassword: t("myProfile.password.currentMissing"),
      }));
      hasError = true;
    }

    if (!newPassword || newPassword.length < 6) {
      setErrors((prev) => ({
        ...prev,
        newPassword: t("myProfile.password.newTooShort"),
      }));
      hasError = true;
    }

    if (newPassword !== confirmPassword) {
      setErrors((prev) => ({
        ...prev,
        confirmPassword: t("auth.register.passwordsDiffer"),
      }));
      hasError = true;
    }

    if (hasError) return;

    setIsLoading(true);
    try {
      await onSave(currentPassword, newPassword, confirmPassword);
      handleClose();
    } catch (error) {
      console.error("Failed to change password:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    if (!isLoading) {
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setErrors({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
      onClose();
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={t("myProfile.password.title")}
      isBusy={isLoading}
    >
      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          type="password"
          label={t("myProfile.password.current")}
          autoComplete="current-password"
          placeholder={t("myProfile.password.currentPlaceholder")}
          value={currentPassword}
          onChange={(e) => setCurrentPassword(e.target.value)}
          error={errors.currentPassword}
          disabled={isLoading}
        />

        <Input
          type="password"
          label={t("myProfile.password.new")}
          autoComplete="new-password"
          placeholder={t("auth.register.passwordPlaceholder")}
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          error={errors.newPassword}
          disabled={isLoading}
        />

        <Input
          type="password"
          label={t("myProfile.password.repeat")}
          autoComplete="new-password"
          placeholder={t("myProfile.password.repeatPlaceholder")}
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          error={errors.confirmPassword}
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
            {isLoading ? t("myProfile.password.busy") : t("myProfile.password.title")}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
