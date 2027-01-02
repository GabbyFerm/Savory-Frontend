import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useAuth } from "../../context/AuthContext";
import Input from "../common/Input";
import Button from "../common/Button";
import Modal from "../common/Modal";

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSwitchToRegister: () => void;
}

export default function LoginModal({ isOpen, onClose, onSwitchToRegister }: LoginModalProps) {
  const { t } = useTranslation();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({ email: "", password: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Clear previous errors
    setErrors({ email: "", password: "" });

    // Simple validation
    if (!email) {
      setErrors((prev) => ({ ...prev, email: t("auth.emailRequired") }));
      return;
    }
    if (!password) {
      setErrors((prev) => ({ ...prev, password: t("auth.passwordRequired") }));
      return;
    }

    setIsLoading(true);

    try {
      await login({ email, password });
      // On success, AuthContext will navigate to dashboard and show toast
      onClose();
      // Reset form
      setEmail("");
      setPassword("");
    } catch (error) {
      // Error toast is shown in AuthContext
      console.error("Login error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    if (!isLoading) {
      setEmail("");
      setPassword("");
      setErrors({ email: "", password: "" });
      onClose();
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={t("auth.login.title")}
      subtitle={t("auth.login.subtitle")}
      isBusy={isLoading}
    >
      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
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

        <Input
          type="password"
          label={t("auth.password")}
          autoComplete="current-password"
          placeholder={t("auth.login.passwordPlaceholder")}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
          disabled={isLoading}
        />

        <Button type="submit" fullWidth disabled={isLoading}>
          {isLoading ? t("auth.login.busy") : t("auth.logIn")}
        </Button>
      </form>

      {/* Switch to Register */}
      <div className="mt-6 text-center">
        <p className="text-sm text-muted">
          {t("auth.login.noAccount")}{" "}
          <button
            onClick={() => {
              onClose();
              onSwitchToRegister();
            }}
            disabled={isLoading}
            className="text-darkTeal underline hover:no-underline font-bold transition disabled:opacity-50"
          >
            {t("auth.signUp")}
          </button>
        </p>
      </div>
    </Modal>
  );
}
