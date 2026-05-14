// src/components/layout/Header.tsx
import { routes } from "../../app/routes";
import type { PageId } from "../../types/navigation";

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (pageId: PageId) => void;
}

export function Header({ currentPage, onNavigate }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-orange-200/10 bg-[#090503]/90 backdrop-blur-xl">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-orange-400/35 to-transparent" />

      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-6">
        <button type="button" onClick={() => onNavigate("home")} className="text-left">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-orange-400/45 bg-gradient-to-br from-orange-500/25 to-[#1a120d] text-lg shadow-[0_0_28px_rgba(249,115,22,0.24)]">
              ⚒️
            </div>
            <div>
              <p className="text-base font-black tracking-[0.2em] text-orange-50">
                FORGE SAFE
              </p>
              <p className="text-xs font-medium tracking-wide text-orange-200/65">
                atelier · vigilance · sécurité
              </p>
            </div>
          </div>
        </button>

        <nav className="hidden items-center gap-2 md:flex">
          {routes.map((route) => {
            const isActive = currentPage === route.id;

            return (
              <button
                key={route.id}
                type="button"
                onClick={() => onNavigate(route.id)}
                className={`rounded-xl border px-3 py-2 text-sm font-medium transition duration-200 ${
                  isActive
                    ? "border-orange-300/55 bg-orange-500/18 text-orange-50 shadow-[0_0_20px_rgba(249,115,22,0.22)]"
                    : "border-transparent text-orange-100/70 hover:border-orange-200/20 hover:bg-[#24160d]/85 hover:text-orange-50"
                }`}
              >
                {route.label}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}