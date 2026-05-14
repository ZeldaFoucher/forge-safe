// src/components/ui/Button.tsx
import type { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger" | "success";
}

export function Button({
  className = "",
  variant = "primary",
  ...props
}: ButtonProps) {
  const base =
    "inline-flex min-h-11 items-center justify-center rounded-xl px-4 py-2 text-sm font-semibold tracking-wide transition duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#090503] disabled:opacity-50";

  const styles: Record<NonNullable<ButtonProps["variant"]>, string> = {
    primary:
      "border border-orange-300/30 bg-gradient-to-b from-orange-400 to-orange-600 text-[#120804] shadow-[0_0_26px_rgba(249,115,22,0.28)] hover:from-orange-300 hover:to-orange-500 focus:ring-orange-400",
    secondary:
      "border border-orange-200/15 bg-[#24160d]/90 text-orange-100 hover:border-orange-300/35 hover:bg-[#321d10] focus:ring-orange-300",
    danger:
      "border border-rose-300/25 bg-gradient-to-b from-rose-500 to-red-700 text-white shadow-[0_0_24px_rgba(225,29,72,0.18)] hover:from-rose-400 hover:to-red-600 focus:ring-rose-400",
    success:
      "border border-emerald-300/25 bg-gradient-to-b from-emerald-500 to-emerald-700 text-[#03130d] shadow-[0_0_24px_rgba(16,185,129,0.16)] hover:from-emerald-400 hover:to-emerald-600 focus:ring-emerald-400",
  };

  return <button className={`${base} ${styles[variant]} ${className}`} {...props} />;
}