import { useState } from "react";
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
        userName: "Username must be at least 3 characters",
      }));
      hasError = true;
    }

    if (!formData.email) {
      setErrors((prev) => ({ ...prev, email: "Email is required" }));
      hasError = true;
    }

    if (!formData.password || formData.password.length < 6) {
      setErrors((prev) => ({
        ...prev,
        password: "Password must be at least 6 characters",
      }));
      hasError = true;
    }

    if (formData.password !== formData.confirmPassword) {
      setErrors((prev) => ({
        ...prev,
        confirmPassword: "Passwords do not match",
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
      title="Join Savory"
      subtitle="Create your account and start cooking"
      isBusy={isLoading}
    >
      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          type="text"
          label="Username"
          autoComplete="username"
          placeholder="Choose a username"
          value={formData.userName}
          onChange={(e) => setFormData({ ...formData, userName: e.target.value })}
          error={errors.userName}
          disabled={isLoading}
        />

        <Input
          type="email"
          label="Email"
          autoComplete="email"
          placeholder="your@email.com"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          error={errors.email}
          disabled={isLoading}
        />

        <Input
          type="password"
          label="Password"
          autoComplete="new-password"
          placeholder="Min. 6 characters"
          value={formData.password}
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          error={errors.password}
          disabled={isLoading}
        />

        <Input
          type="password"
          label="Confirm Password"
          autoComplete="new-password"
          placeholder="Re-enter your password"
          value={formData.confirmPassword}
          onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
          error={errors.confirmPassword}
          disabled={isLoading}
        />

        <AvatarColorPicker
          label="Choose Your Avatar Color"
          selectedColor={formData.avatarColor}
          onSelect={(color) => setFormData({ ...formData, avatarColor: color })}
          disabled={isLoading}
        />

        <Button type="submit" variant="primary" fullWidth disabled={isLoading}>
          {isLoading ? "Creating Account..." : "Sign Up"}
        </Button>
      </form>

      {/* Switch to Login */}
      <div className="mt-6 text-center">
        <p className="text-sm text-dark/80">
          Already have an account?{" "}
          <button
            onClick={() => {
              onClose();
              onSwitchToLogin();
            }}
            disabled={isLoading}
            className="text-darkTeal underline hover:no-underline font-bold transition disabled:opacity-50"
          >
            Login
          </button>
        </p>
      </div>
    </Modal>
  );
}
