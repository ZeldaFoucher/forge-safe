// src/pages/EquipmentPage.tsx
import { useState } from "react";
import { EquipmentCard } from "../components/pedagogy/EquipmentCard";
import { Card } from "../components/ui/Card";
import { SectionTitle } from "../components/ui/SectionTitle";
import { equipmentItems } from "../data/equipment";

type EquipmentFamilyId =
  | "epi"
  | "respiratory"
  | "ventilation"
  | "fire"
  | "heat"
  | "first-aid"
  | "machines"
  | "storage"
  | "signage"
  | "specialized";

type EquipmentFilter = "all" | EquipmentFamilyId;

interface EquipmentFamily {
  id: EquipmentFamilyId;
  title: string;
  subtitle: string;
  icon: string;
  tone: "orange" | "cyan" | "red" | "emerald" | "amber" | "lime" | "slate";
  itemIds: string[];
}

const equipmentFamilies: EquipmentFamily[] = [
  {
    id: "epi",
    title: "Protection individuelle",
    subtitle:
      "Les équipements directement portés par l’utilisateur : yeux, mains, corps, pieds, audition et tenue.",
    icon: "🦺",
    tone: "orange",
    itemIds: [
      "safety-glasses-impact",
      "safety-glasses-side-shields",
      "safety-glasses-uv",
      "face-shield",
      "cut-resistant-gloves",
      "thermal-gloves",
      "nitrile-gloves",
      "leather-gloves",
      "leather-apron",
      "fire-resistant-apron",
      "work-coat",
      "safety-shoes",
      "earplugs",
      "ear-defenders",
      "hair-protection",
    ],
  },
  {
    id: "respiratory",
    title: "Protection respiratoire",
    subtitle:
      "Masques et filtres pour limiter l’inhalation de poussières, fumées, particules fines et vapeurs.",
    icon: "🫁",
    tone: "cyan",
    itemIds: ["ffp2-mask", "ffp3-mask", "half-mask-cartridges", "full-face-mask"],
  },
  {
    id: "ventilation",
    title: "Ventilation & aspiration",
    subtitle:
      "Systèmes collectifs qui captent les poussières, fumées et vapeurs avant leur dispersion.",
    icon: "🌬️",
    tone: "cyan",
    itemIds: [
      "dust-extraction-system",
      "fume-hood",
      "articulated-extraction-arm",
      "workshop-ventilation",
      "particle-filter",
      "industrial-air-purifier",
    ],
  },
  {
    id: "fire",
    title: "Sécurité incendie",
    subtitle:
      "Équipements essentiels pour détecter, alerter, contenir et intervenir face à un départ de feu.",
    icon: "🧯",
    tone: "red",
    itemIds: [
      "powder-extinguisher",
      "co2-extinguisher",
      "water-spray-extinguisher",
      "fire-blanket",
      "smoke-detector",
      "gas-detector",
      "fire-alarm",
      "fireproof-cabinet",
    ],
  },
  {
    id: "heat",
    title: "Soudure & chaleur",
    subtitle:
      "Matériel lié aux flammes, au gaz, aux pièces chaudes et aux surfaces résistantes à la chaleur.",
    icon: "🔥",
    tone: "amber",
    itemIds: [
      "torch",
      "refractory-support",
      "heat-tweezers",
      "flame-guard",
      "gas-regulator",
      "gas-bottle-storage",
    ],
  },
  {
    id: "first-aid",
    title: "Premiers secours",
    subtitle:
      "Dispositifs permettant de réagir immédiatement après une coupure, projection, brûlure ou urgence.",
    icon: "➕",
    tone: "emerald",
    itemIds: [
      "first-aid-kit",
      "eye-wash-bottle",
      "eye-wash-station",
      "safety-shower",
      "defibrillator",
      "emergency-numbers",
    ],
  },
  {
    id: "machines",
    title: "Sécurité des machines",
    subtitle:
      "Protections techniques pour réduire les projections, contacts dangereux et démarrages accidentels.",
    icon: "⚙️",
    tone: "slate",
    itemIds: [
      "machine-guard",
      "emergency-stop",
      "secured-switch",
      "rotating-tool-protection",
      "secured-work-light",
      "anti-slip-mat",
    ],
  },
  {
    id: "storage",
    title: "Stockage sécurisé",
    subtitle:
      "Organisation des produits, déchets et outils pour éviter fuites, réactions, chutes et contamination.",
    icon: "🧪",
    tone: "lime",
    itemIds: [
      "chemical-storage-cabinet",
      "retention-tray",
      "product-labeling",
      "secure-tool-storage",
      "hazardous-waste-collector",
    ],
  },
  {
    id: "signage",
    title: "Signalétique",
    subtitle:
      "Repères visuels, consignes et documents qui rendent les règles lisibles au bon endroit.",
    icon: "🚧",
    tone: "amber",
    itemIds: [
      "safety-posters",
      "evacuation-plan",
      "floor-marking",
      "safety-data-sheets",
      "safety-instructions",
    ],
  },
  {
    id: "specialized",
    title: "Équipements spécialisés",
    subtitle:
      "Matériel propre à certaines opérations : ultrasons, fonte, sablage, centrifugation ou décapage.",
    icon: "🛠️",
    tone: "red",
    itemIds: [
      "secure-ultrasonic-bath",
      "casting-machine",
      "casting-centrifuge",
      "sandblasting-cabinet",
      "chemical-pickling-bath",
    ],
  },
];

function getEquipmentById(id: string) {
  return equipmentItems.find((equipment) => equipment.id === id);
}

export function EquipmentPage() {
  const [activeFilter, setActiveFilter] = useState<EquipmentFilter>("all");

  const visibleFamilies =
    activeFilter === "all"
      ? equipmentFamilies
      : equipmentFamilies.filter((family) => family.id === activeFilter);

  return (
    <div className="space-y-8">
      <section className="relative overflow-hidden rounded-4xl border border-orange-300/20 bg-[#160d08] p-6 shadow-[0_26px_80px_rgba(9,5,3,0.55)] md:p-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_10%,rgba(249,115,22,0.22),transparent_22rem),radial-gradient(circle_at_85%_20%,rgba(20,184,166,0.08),transparent_18rem),linear-gradient(135deg,rgba(255,237,213,0.04),transparent_45%)]" />
        <div className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-transparent via-orange-400/70 to-transparent" />

        <div className="relative space-y-5">
          <SectionTitle
            title="Bibliothèque des équipements"
            subtitle="Explore les protections individuelles, systèmes collectifs, dispositifs incendie, secours, stockage et équipements spécialisés d’un atelier de joaillerie sécurisé."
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

            {equipmentFamilies.map((family) => {
              const isActive = activeFilter === family.id;

              return (
                <button
                  key={family.id}
                  type="button"
                  onClick={() => setActiveFilter(family.id)}
                  className={`rounded-full border px-3 py-2 text-xs font-bold uppercase tracking-[0.14em] transition duration-200 ${
                    isActive
                      ? "border-orange-300/70 bg-orange-500/25 text-orange-50 shadow-[0_0_18px_rgba(249,115,22,0.22)]"
                      : "border-orange-200/15 bg-[#090503]/45 text-orange-100/70 hover:border-orange-300/35 hover:text-orange-50"
                  }`}
                >
                  {family.title}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {visibleFamilies.map((family) => {
        const familyItems = family.itemIds
          .map((id) => getEquipmentById(id))
          .filter((equipment): equipment is NonNullable<typeof equipment> =>
            Boolean(equipment)
          );

        return (
          <section key={family.id} className="space-y-4">
            <Card className="border-orange-300/15">
              <div className="flex items-start gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-orange-300/25 bg-orange-500/12 text-3xl shadow-[0_0_24px_rgba(249,115,22,0.14)]">
                  {family.icon}
                </div>

                <div>
                  <p className="text-xs font-black uppercase tracking-[0.22em] text-orange-300">
                    {familyItems.length} équipements
                  </p>
                  <h2 className="mt-1 text-2xl font-black text-orange-50">
                    {family.title}
                  </h2>
                  <p className="mt-2 max-w-3xl text-sm leading-6 text-orange-100/70">
                    {family.subtitle}
                  </p>
                </div>
              </div>
            </Card>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              {familyItems.map((equipment) => (
                <EquipmentCard
                  key={equipment.id}
                  equipment={equipment}
                  familyLabel={family.title}
                  tone={family.tone}
                />
              ))}
            </div>
          </section>
        );
      })}

      <Card className="border-emerald-400/25">
        <div className="space-y-3">
          <p className="text-xs font-black uppercase tracking-[0.22em] text-emerald-300">
            rappel prévention
          </p>
          <h2 className="text-xl font-bold text-orange-50">
            Un équipement ne protège que s’il est choisi, porté, entretenu et
            compris.
          </h2>
          <p className="text-sm leading-6 text-orange-100/70">
            La sécurité repose sur la combinaison entre protections individuelles,
            équipements collectifs, organisation des espaces, formation et
            vigilance permanente. Même une opération simple peut devenir
            dangereuse sans protection adaptée.
          </p>
        </div>
      </Card>
    </div>
  );
}