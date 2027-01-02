import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useAuth } from "../../context/AuthContext";
import Input from "../common/Input";
import Button from "../common/Button";
import AvatarColorPicker from "../common/AvatarColorPicker";
import Modal from "../common/Modal";
import { getRandomAvatarColor } from "../../utils/avatarColors";

interface RegisterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSwitchToLogin: () => void;
}

export default function RegisterModal({ isOpen, onClose, onSwitchToLogin }: RegisterModalProps) {
  const { t } = useTranslation();
  const { register } = useAuth();
  const [formData, setFormData] = useState({
    userName: "",
    email: "",
    password: "",
    confirmPassword: "",
    avatarColor: getRandomAvatarColor(),
  });
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({
    userName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Clear previous errors
    setErrors({
      userName: "",
      email: "",
      password: "",
      confirmPassword: "",
    });

    // Validation
    let hasError = false;

    if (!formData.userName || formData.userName.length < 3) {
      setErrors((prev) => ({
        ...prev,
        userName: t("auth.register.userNameTooShort"),
      }));
      hasError = true;
    }

    if (!formData.email) {
      setErrors((prev) => ({ ...prev, email: t("auth.emailRequired") }));
      hasError = true;
    }

    if (!formData.password || formData.password.length < 6) {
      setErrors((prev) => ({
        ...prev,
        password: t("auth.register.passwordTooShort"),
      }));
      hasError = true;
    }

    if (formData.password !== formData.confirmPassword) {
      setErrors((prev) => ({
        ...prev,
        confirmPassword: t("auth.register.passwordsDiffer"),
      }));
      hasError = true;
    }

    if (hasError) return;

    setIsLoading(true);

    try {
      await register({
        userName: formData.userName,
        email: formData.email,
        password: formData.password,
        avatarColor: formData.avatarColor,
      });
      // On success, AuthContext will navigate to dashboard and show toast
      onClose();
      // Reset form
      setFormData({
        userName: "",
        email: "",
        password: "",
        confirmPassword: "",
        avatarColor: getRandomAvatarColor(),
      });
    } catch (error) {
      // Error toast is shown in AuthContext
      console.error("Registration error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    if (!isLoading) {
      setFormData({
        userName: "",
        email: "",
        password: "",
        confirmPassword: "",
        avatarColor: getRandomAvatarColor(),
      });
      setErrors({
        userName: "",
        email: "",
        password: "",
        confirmPassword: "",
      });
      onClose();
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={t("auth.register.title")}
      subtitle={t("auth.register.subtitle")}
      isBusy={isLoading}
    >
      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          type="text"
          label={t("auth.register.userName")}
          autoComplete="username"
          placeholder={t("auth.register.userNamePlaceholder")}
          value={formData.userName}
          onChange={(e) => setFormData({ ...formData, userName: e.target.value })}
          error={errors.userName}
          disabled={isLoading}
        />

        <Input
          type="email"
          label={t("auth.email")}
          autoComplete="email"
          placeholder={t("auth.emailPlaceholder")}
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          error={errors.email}
          disabled={isLoading}
        />

        <Input
          type="password"
          label={t("auth.password")}
          autoComplete="new-password"
          placeholder={t("auth.register.passwordPlaceholder")}
          value={formData.password}
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          error={errors.password}
          disabled={isLoading}
        />

        <Input
          type="password"
          label={t("auth.register.repeatPassword")}
          autoComplete="new-password"
          placeholder={t("auth.register.repeatPasswordPlaceholder")}
          value={formData.confirmPassword}
          onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
          error={errors.confirmPassword}
          disabled={isLoading}
        />

        <AvatarColorPicker
          label={t("auth.register.chooseColor")}
          selectedColor={formData.avatarColor}
          onSelect={(color) => setFormData({ ...formData, avatarColor: color })}
          disabled={isLoading}
        />

        <Button type="submit" fullWidth disabled={isLoading}>
          {isLoading ? t("auth.register.busy") : t("auth.signUp")}
        </Button>
      </form>

      {/* Switch to Login */}
      <div className="mt-6 text-center">
        <p className="text-sm text-muted">
          {t("auth.register.hasAccount")}{" "}
          <button
            onClick={() => {
              onClose();
              onSwitchToLogin();
            }}
            disabled={isLoading}
            className="text-darkTeal underline hover:no-underline font-bold transition disabled:opacity-50"
          >
            {t("auth.logIn")}
          </button>
        </p>
      </div>
    </Modal>
  );
}
