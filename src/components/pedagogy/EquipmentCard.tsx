import type { EquipmentItem } from "../../types/pedagogy";
import { Badge } from "../ui/Badge";
import { Card } from "../ui/Card";

interface EquipmentCardProps {
  equipment: EquipmentItem;
  familyLabel?: string;
  tone?: "orange" | "cyan" | "red" | "emerald" | "amber" | "lime" | "slate";
}

const equipmentIcons: Record<string, string> = {
  "safety-glasses-impact": "🥽",
  "safety-glasses-side-shields": "🥽",
  "safety-glasses-uv": "🕶️",
  "face-shield": "🛡️",
  "cut-resistant-gloves": "🧤",
  "thermal-gloves": "🔥",
  "nitrile-gloves": "🧪",
  "leather-gloves": "🧤",
  "ffp2-mask": "😷",
  "ffp3-mask": "😷",
  "half-mask-cartridges": "🫁",
  "full-face-mask": "🛡️",
  "leather-apron": "🦺",
  "fire-resistant-apron": "🔥",
  "work-coat": "🥼",
  "safety-shoes": "🥾",
  earplugs: "👂",
  "ear-defenders": "🎧",
  "hair-protection": "🧢",
  "dust-extraction-system": "🌫️",
  "fume-hood": "💨",
  "articulated-extraction-arm": "🦾",
  "workshop-ventilation": "🌬️",
  "particle-filter": "▦",
  "industrial-air-purifier": "🌀",
  "powder-extinguisher": "🧯",
  "co2-extinguisher": "🧯",
  "water-spray-extinguisher": "🧯",
  "fire-blanket": "▰",
  "smoke-detector": "🚨",
  "gas-detector": "⚠️",
  "fire-alarm": "🔔",
  "fireproof-cabinet": "🔥",
  torch: "🔥",
  "refractory-support": "🧱",
  "heat-tweezers": "🛠️",
  "flame-guard": "🛡️",
  "gas-regulator": "⛽",
  "gas-bottle-storage": "🧯",
  "first-aid-kit": "➕",
  "eye-wash-bottle": "💧",
  "eye-wash-station": "👁️",
  "safety-shower": "🚿",
  defibrillator: "⚡",
  "emergency-numbers": "☎️",
  "machine-guard": "⚙️",
  "emergency-stop": "⛔",
  "secured-switch": "🔘",
  "rotating-tool-protection": "🛠️",
  "secured-work-light": "💡",
  "anti-slip-mat": "▤",
  "chemical-storage-cabinet": "🧪",
  "retention-tray": "▣",
  "product-labeling": "🏷️",
  "secure-tool-storage": "🧰",
  "hazardous-waste-collector": "☣️",
  "safety-posters": "⚠️",
  "evacuation-plan": "🧭",
  "floor-marking": "🚧",
  "safety-data-sheets": "📄",
  "safety-instructions": "📋",
  "secure-ultrasonic-bath": "📡",
  "casting-machine": "🔥",
  "casting-centrifuge": "🌀",
  "sandblasting-cabinet": "🌫️",
  "chemical-pickling-bath": "🧪",
};

const toneStyles: Record<
  NonNullable<EquipmentCardProps["tone"]>,
  {
    frame: string;
    icon: string;
    badge: "neutral" | "warning" | "danger" | "success" | "info";
    line: string;
  }
> = {
  orange: {
    frame: "border-orange-400/25",
    icon: "border-orange-300/30 bg-orange-500/15 text-orange-100",
    badge: "warning",
    line: "from-orange-600 via-orange-400 to-amber-200",
  },
  cyan: {
    frame: "border-cyan-300/25",
    icon: "border-cyan-300/30 bg-cyan-500/10 text-cyan-100",
    badge: "info",
    line: "from-cyan-500 via-slate-300 to-orange-200",
  },
  red: {
    frame: "border-red-400/25",
    icon: "border-red-300/30 bg-red-500/12 text-red-100",
    badge: "danger",
    line: "from-red-700 via-orange-500 to-amber-200",
  },
  emerald: {
    frame: "border-emerald-400/25",
    icon: "border-emerald-300/30 bg-emerald-500/10 text-emerald-100",
    badge: "success",
    line: "from-emerald-500 via-teal-300 to-orange-200",
  },
  amber: {
    frame: "border-amber-400/25",
    icon: "border-amber-300/30 bg-amber-500/12 text-amber-100",
    badge: "warning",
    line: "from-amber-600 via-yellow-300 to-orange-300",
  },
  lime: {
    frame: "border-lime-400/25",
    icon: "border-lime-300/30 bg-lime-500/10 text-lime-100",
    badge: "success",
    line: "from-lime-500 via-emerald-300 to-yellow-200",
  },
  slate: {
    frame: "border-orange-200/15",
    icon: "border-orange-200/20 bg-[#090503]/50 text-orange-100",
    badge: "neutral",
    line: "from-stone-500 via-orange-300 to-stone-200",
  },
};

export function EquipmentCard({
  equipment,
  familyLabel = "Équipement atelier",
  tone = "orange",
}: EquipmentCardProps) {
  const styles = toneStyles[tone];
  const icon = equipmentIcons[equipment.id] ?? "🧰";

  return (
    <Card className={`${styles.frame} group h-full`}>
      <div className="flex h-full flex-col gap-4">
        <div className="flex items-start justify-between gap-3">
          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border text-2xl shadow-[0_0_22px_rgba(249,115,22,0.12)] transition duration-200 group-hover:scale-[1.03] ${styles.icon}`}
          >
            {icon}
          </div>

          <Badge label={familyLabel} tone={styles.badge} />
        </div>

        <div>
          <h3 className="text-lg font-bold text-orange-50">{equipment.name}</h3>
          <p className="mt-2 text-sm leading-6 text-orange-100/75">
            {equipment.purpose}
          </p>
        </div>

        <div className="h-1.5 overflow-hidden rounded-full bg-[#090503]">
          <div className={`h-full rounded-full bg-linear-to-r ${styles.line}`} />
        </div>

        <div className="space-y-3 text-sm">
          <p className="rounded-2xl border border-emerald-400/20 bg-emerald-500/10 p-3 leading-6 text-emerald-100">
            <span className="font-bold">À utiliser : </span>
            {equipment.whenToUse}
          </p>

          {equipment.commonMistake ? (
            <p className="rounded-2xl border border-amber-400/25 bg-amber-500/10 p-3 leading-6 text-amber-100">
              <span className="font-bold">Erreur fréquente : </span>
              {equipment.commonMistake}
            </p>
          ) : null}
        </div>
      </div>
    </Card>
  );
}