import { ButtonHTMLAttributes, forwardRef } from "react";
import clsx from "clsx";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { children, className, variant = "primary", size = "md", ...props },
    ref
  ) => {
    const base =
      "rounded-md font-medium transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-offset-2";
    const variants = {
      primary:
        "bg-velmax-accent text-white hover:bg-green-500 focus:ring-velmax-accent",
      outline:
        "border border-velmax-primary text-velmax-primary hover:bg-velmax-primary hover:text-white",
      ghost: "text-velmax-primary hover:text-velmax-accent",
    };
    const sizes = {
      sm: "px-3 py-1.5 text-sm",
      md: "px-5 py-2 text-base",
      lg: "px-6 py-3 text-lg",
    };

    return (
      <button
        ref={ref}
        className={clsx(base, variants[variant], sizes[size], className)}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
