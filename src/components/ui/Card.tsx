// src/components/ui/Card.tsx
import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className = "" }: CardProps) {
  return (
    <section
      className={`relative overflow-hidden rounded-2xl border border-orange-200/10 bg-[#1a120d]/85 p-4 shadow-[0_18px_55px_rgba(9,5,3,0.5),inset_0_1px_0_rgba(255,237,213,0.05)] backdrop-blur-sm transition duration-200 before:pointer-events-none before:absolute before:left-0 before:top-0 before:h-px before:w-full before:bg-linear-to-r before:from-transparent before:via-orange-200/30 before:to-transparent after:pointer-events-none after:absolute after:right-3 after:top-3 after:h-3 after:w-3 after:border-r after:border-t after:border-orange-300/25 hover:border-orange-300/25 hover:bg-[#21160f]/90 hover:shadow-[0_22px_65px_rgba(9,5,3,0.58),0_0_30px_rgba(249,115,22,0.08)] md:p-5 ${className}`}
    >
      <div className="relative z-10">
        {children}
      </div>
    </section>
  );
}