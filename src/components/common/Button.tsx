import type { ButtonHTMLAttributes, ReactNode, Ref } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger" | "outline" | "buttonText";
  children: ReactNode;
  fullWidth?: boolean;
  ref?: Ref<HTMLButtonElement>;
}

export default function Button({
  variant = "primary",
  children,
  fullWidth = false,
  className = "",
  ...props
}: ButtonProps) {
  const baseStyles =
    "font-semibold px-6 py-3 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed";

  const variants = {
    primary: "bg-secondary hover:bg-secondary/90 text-dark",
    secondary: "bg-darkTeal hover:bg-darkTeal/90 text-light",
    danger: "bg-red-600 hover:bg-red-700 text-white",
    outline: "border-2 border-darkTeal text-darkTeal hover:bg-darkTeal hover:text-light",
    buttonText: "text-darkTeal hover:underline",
  };

  const widthClass = fullWidth ? "w-full" : "";

  return (
    <button className={`${baseStyles} ${variants[variant]} ${widthClass} ${className}`} {...props}>
      {children}
    </button>
  );
}
