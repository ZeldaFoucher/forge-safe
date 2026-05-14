// src/pages/RiskSituationsPage.tsx
import { useState } from "react";
import { RiskCard } from "../components/pedagogy/RiskCard";
import { Card } from "../components/ui/Card";
import { SectionTitle } from "../components/ui/SectionTitle";
import { risks } from "../data/risks";
import type { RiskCategory } from "../types/pedagogy";

type RiskFilter = "all" | RiskCategory;

const categoryLabels: Record<RiskCategory, string> = {
  fire: "Incendie",
  chemical: "Chimique",
  tool: "Mécanique",
  posture: "Posture",
  electrical: "Électrique",
  general: "Général",
  thermal: "Thermique",
  visual: "Visuel",
  auditory: "Auditif",
  respiratory: "Respiratoire",
  vibration: "Vibrations",
  laser: "Laser",
  ultrasound: "Ultrasons",
  psychological: "Psychologique",
  storage: "Stockage",
  circulation: "Circulation",
  explosion: "Explosion",
  ergonomic: "Ergonomie",
};

const availableCategories = Array.from(
  new Set(risks.map((risk) => risk.category))
).sort((firstCategory, secondCategory) =>
  categoryLabels[firstCategory].localeCompare(
    categoryLabels[secondCategory],
    "fr"
  )
);

export function RiskSituationsPage() {
  const [activeFilter, setActiveFilter] = useState<RiskFilter>("all");

  const filteredRisks =
    activeFilter === "all"
      ? risks
      : risks.filter((risk) => risk.category === activeFilter);

  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-4xl border border-orange-300/20 bg-[#160d08] p-6 shadow-[0_26px_80px_rgba(9,5,3,0.55)] md:p-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_10%,rgba(249,115,22,0.22),transparent_22rem),linear-gradient(135deg,rgba(255,237,213,0.04),transparent_45%)]" />

        <div className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-transparent via-orange-400/70 to-transparent" />

        <div className="relative space-y-5">
          <SectionTitle
            title="Risques et réflexes"
            subtitle="Explore les principaux dangers rencontrés en atelier de bijouterie / joaillerie et apprends les bons réflexes associés."
          />

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveFilter("all")}
              className={`rounded-full border px-3 py-2 text-xs font-bold uppercase tracking-[0.14em] transition duration-200 ${
                activeFilter === "all"
                  ? "border-orange-300/70 bg-orange-500/25 text-orange-50 shadow-[0_0_18px_rgba(249,115,22,0.22)]"
                  : "border-orange-200/15 bg-[#090503]/45 text-orange-100/70 hover:border-orange-300/35 hover:text-orange-50"
              }`}
            >
              Tous
            </button>

            {availableCategories.map((category) => {
              const isActive = activeFilter === category;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveFilter(category)}
                  className={`rounded-full border px-3 py-2 text-xs font-bold uppercase tracking-[0.14em] transition duration-200 ${
                    isActive
                      ? "border-orange-300/70 bg-orange-500/25 text-orange-50 shadow-[0_0_18px_rgba(249,115,22,0.22)]"
                      : "border-orange-200/15 bg-[#090503]/45 text-orange-100/70 hover:border-orange-300/35 hover:text-orange-50"
                  }`}
                >
                  {categoryLabels[category]}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {filteredRisks.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredRisks.map((risk) => (
            <RiskCard key={risk.id} risk={risk} />
          ))}
        </div>
      ) : (
        <Card>Aucun risque renseigné pour cette famille.</Card>
      )}
    </div>
  );
}