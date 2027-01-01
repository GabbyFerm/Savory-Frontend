import { useState } from "react";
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
      setPasswordError("Password is required");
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
    <Modal isOpen={isOpen} onClose={handleClose} title="Delete Account" isBusy={isDeleting}>
      <p className="text-dark/80 mb-6">
        This deletes your account, all your recipes with their images, and the ingredients you have
        added. This action cannot be undone.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          type="password"
          label="Password"
          autoComplete="current-password"
          placeholder="Enter your password"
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
            Cancel
          </Button>
          <Button type="submit" variant="danger" disabled={isDeleting} fullWidth>
            {isDeleting ? "Deleting..." : "Delete Account"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
