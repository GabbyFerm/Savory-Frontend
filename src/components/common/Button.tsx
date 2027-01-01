import type { ButtonHTMLAttributes, ReactNode, Ref } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger" | "outline" | "link";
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
  const baseStyles = "rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed";
  const filledStyles = "font-semibold px-6 py-3";

  const variants = {
    primary: `${filledStyles} bg-secondary hover:bg-secondary/90 text-dark`,
    secondary: `${filledStyles} bg-darkTeal hover:bg-darkTeal/90 text-light`,
    danger: `${filledStyles} bg-red-600 hover:bg-red-700 text-white`,
    outline: `${filledStyles} border-2 border-darkTeal text-darkTeal hover:bg-darkTeal hover:text-light`,
    // Looks like a link, for actions that should be easy to find but not shout
    link: "inline-flex items-center gap-2 font-medium py-2 text-darkTeal hover:underline",
  };

  const widthClass = fullWidth ? "w-full" : "";

  return (
    <button className={`${baseStyles} ${variants[variant]} ${widthClass} ${className}`} {...props}>
      {children}
    </button>
  );
}
