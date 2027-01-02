import { useState } from "react";
import { useTranslation } from "react-i18next";
import Button from "../common/Button";
import Input from "../common/Input";
import Modal from "../common/Modal";

interface DeleteAccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  /** Throws if the account could not be deleted, for example when the password is wrong */
  onDelete: (password: string) => Promise<void>;
}

/** Asks for the password before the account is deleted for good */
export default function DeleteAccountModal({ isOpen, onClose, onDelete }: DeleteAccountModalProps) {
  const { t } = useTranslation();
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  const handleClose = () => {
    setPassword("");
    setPasswordError("");
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!password) {
      setPasswordError(t("auth.passwordRequired"));
      return;
    }

    setPasswordError("");
    setIsDeleting(true);
    try {
      await onDelete(password);
    } catch (error) {
      // The modal stays open, so the user can try another password
      console.error("Failed to delete account:", error);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={t("myProfile.deleteAccount.title")}
      isBusy={isDeleting}
    >
      <p className="text-muted mb-6">{t("myProfile.deleteAccount.warning")}</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          type="password"
          label={t("auth.password")}
          autoComplete="current-password"
          placeholder={t("auth.login.passwordPlaceholder")}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={passwordError}
          disabled={isDeleting}
        />

        <div className="flex gap-3 pt-4">
          <Button
            type="button"
            variant="outline"
            onClick={handleClose}
            disabled={isDeleting}
            fullWidth
          >
            {t("common.cancel")}
          </Button>
          <Button type="submit" variant="danger" disabled={isDeleting} fullWidth>
            {isDeleting ? t("common.deleting") : t("myProfile.deleteAccount.title")}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
