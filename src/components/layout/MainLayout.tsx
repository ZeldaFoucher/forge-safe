// src/components/layout/MainLayout.tsx
import type { ReactNode } from "react";
import type { PageId } from "../../types/navigation";
import { Header } from "./Header";
import { MobileNav } from "./MobileNav";

interface MainLayoutProps {
  children: ReactNode;
  currentPage: PageId;
  onNavigate: (pageId: PageId) => void;
}

export function MainLayout({
  children,
  currentPage,
  onNavigate,
}: MainLayoutProps) {
  return (
    <div className="min-h-screen text-slate-50">
      <Header currentPage={currentPage} onNavigate={onNavigate} />

      <main className="mx-auto w-full max-w-6xl px-4 py-6 pb-28 md:px-6 md:py-8">
        {children}
      </main>

      <MobileNav currentPage={currentPage} onNavigate={onNavigate} />
    </div>
  );
}