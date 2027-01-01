import { useState } from "react";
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
        userName: "Username must be at least 3 characters",
      }));
      hasError = true;
    }

    if (!email) {
      setErrors((prev) => ({ ...prev, email: "Email is required" }));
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
    <Modal isOpen={isOpen} onClose={handleClose} title="Edit Profile" isBusy={isLoading}>
      {/* Avatar Preview */}
      <div className="flex justify-center mb-6">
        <Avatar userName={userName || "User"} avatarColor={avatarColor} size="xl" />
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          type="text"
          label="Username"
          autoComplete="username"
          placeholder="Your username"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          error={errors.userName}
          disabled={isLoading}
        />

        <Input
          type="email"
          label="Email"
          autoComplete="email"
          placeholder="your@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
          disabled={isLoading}
        />

        <AvatarColorPicker
          label="Avatar Color"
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
            Cancel
          </Button>
          <Button type="submit" variant="primary" disabled={isLoading} fullWidth>
            {isLoading ? "Saving..." : "Save Changes"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
