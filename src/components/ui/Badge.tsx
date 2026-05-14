// src/components/ui/Badge.tsx
interface BadgeProps {
  label: string;
  tone?: "neutral" | "warning" | "danger" | "success" | "info";
}

export function Badge({ label, tone = "neutral" }: BadgeProps) {
  const styles: Record<NonNullable<BadgeProps["tone"]>, string> = {
    neutral: "border-orange-200/15 bg-[#24160d]/80 text-orange-100",
    warning: "border-amber-400/40 bg-amber-500/10 text-amber-100",
    danger: "border-red-400/35 bg-red-500/10 text-red-100",
    success: "border-emerald-400/35 bg-emerald-500/10 text-emerald-100",
    info: "border-cyan-300/35 bg-cyan-500/10 text-cyan-100",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold tracking-wide shadow-[inset_0_1px_0_rgba(255,237,213,0.04)] ${styles[tone]}`}
    >
      {label}
    </span>
  );
}