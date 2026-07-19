import { ButtonHTMLAttributes } from "react";
import clsx from "clsx";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "gold" | "dark" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

export function Button({ variant = "gold", size = "md", className, children, ...props }: ButtonProps) {
  const base = "inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-wide transition-all duration-200 active:scale-[0.97] disabled:opacity-50 disabled:pointer-events-none";
  const variants = {
    gold: "bg-gradient-to-br from-gold-light to-gold-dark text-ink shadow-gold hover:-translate-y-0.5",
    dark: "bg-ink text-gold hover:bg-black",
    outline: "border border-ink text-ink hover:bg-ink hover:text-white",
    ghost: "text-ink hover:bg-haze",
  };
  const sizes = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };
  return (
    <button className={clsx(base, variants[variant], sizes[size], className)} {...props}>
      {children}
    </button>
  );
}
