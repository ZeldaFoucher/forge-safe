// src/components/ui/AlertBox.tsx
import type { ReactNode } from "react";

interface AlertBoxProps {
  children: ReactNode;
  tone?: "warning" | "danger" | "success" | "info";
}

export function AlertBox({ children, tone = "warning" }: AlertBoxProps) {
  const styles: Record<NonNullable<AlertBoxProps["tone"]>, string> = {
    warning: "border-amber-400/40 bg-amber-500/10 text-amber-100",
    danger: "border-red-400/40 bg-red-500/10 text-red-100",
    success: "border-emerald-400/35 bg-emerald-500/10 text-emerald-100",
    info: "border-cyan-300/35 bg-cyan-500/10 text-cyan-100",
  };

  return (
    <div
      className={`rounded-2xl border p-4 text-sm leading-6 shadow-[inset_0_1px_0_rgba(255,237,213,0.06),0_18px_45px_rgba(9,5,3,0.25)] ${styles[tone]}`}
    >
      {children}
    </div>
  );
}