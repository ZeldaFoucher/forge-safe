// src/components/layout/MobileNav.tsx
import { routes } from "../../app/routes";
import type { PageId } from "../../types/navigation";

interface MobileNavProps {
  currentPage: PageId;
  onNavigate: (pageId: PageId) => void;
}

export function MobileNav({ currentPage, onNavigate }: MobileNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-orange-200/10 bg-[#090503]/95 px-2 py-2 backdrop-blur-xl md:hidden">
      <div className="grid grid-cols-4 gap-2">
        {routes.map((route) => {
          const isActive = currentPage === route.id;

          return (
            <button
              key={route.id}
              type="button"
              onClick={() => onNavigate(route.id)}
              className={`min-h-11 rounded-xl border px-2 py-2 text-xs font-semibold transition duration-200 ${
                isActive
                  ? "border-orange-300/55 bg-orange-500/18 text-orange-50 shadow-[0_0_18px_rgba(249,115,22,0.2)]"
                  : "border-orange-200/10 bg-[#1a120d]/90 text-orange-100/70"
              }`}
            >
              {route.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}