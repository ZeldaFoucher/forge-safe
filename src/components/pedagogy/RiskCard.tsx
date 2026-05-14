import type { RiskCategory, RiskItem, RiskLevel } from "../../types/pedagogy";
import { Badge } from "../ui/Badge";
import { Card } from "../ui/Card";

interface RiskCardProps {
  risk: RiskItem;
}

const categoryVisuals: Record<
  RiskCategory,
  {
    icon: string;
    label: string;
    tone: "neutral" | "warning" | "danger" | "success" | "info";
    frame: string;
    iconBox: string;
    bar: string;
  }
> = {
  fire: {
    icon: "🔥",
    label: "Incendie",
    tone: "danger",
    frame: "border-red-400/25",
    iconBox: "border-red-300/25 bg-red-500/15 text-red-100",
    bar: "from-red-600 via-orange-500 to-amber-300",
  },
  chemical: {
    icon: "🧪",
    label: "Chimique",
    tone: "success",
    frame: "border-lime-300/25",
    iconBox: "border-lime-300/25 bg-lime-500/10 text-lime-100",
    bar: "from-lime-500 via-emerald-400 to-yellow-200",
  },
  tool: {
    icon: "🛠️",
    label: "Mécanique",
    tone: "neutral",
    frame: "border-orange-300/20",
    iconBox: "border-orange-300/25 bg-orange-500/12 text-orange-100",
    bar: "from-zinc-500 via-orange-400 to-orange-200",
  },
  posture: {
    icon: "🧍",
    label: "Posture",
    tone: "warning",
    frame: "border-amber-300/20",
    iconBox: "border-amber-300/25 bg-amber-500/12 text-amber-100",
    bar: "from-amber-500 via-orange-300 to-yellow-100",
  },
  electrical: {
    icon: "⚡",
    label: "Électrique",
    tone: "info",
    frame: "border-cyan-300/25",
    iconBox: "border-cyan-300/25 bg-cyan-500/10 text-cyan-100",
    bar: "from-cyan-500 via-blue-300 to-orange-200",
  },
  general: {
    icon: "⚠️",
    label: "Général",
    tone: "warning",
    frame: "border-amber-300/20",
    iconBox: "border-amber-300/25 bg-amber-500/12 text-amber-100",
    bar: "from-amber-500 via-orange-400 to-red-300",
  },
  thermal: {
    icon: "🌡️",
    label: "Thermique",
    tone: "danger",
    frame: "border-orange-400/30",
    iconBox: "border-orange-300/30 bg-orange-500/18 text-orange-100",
    bar: "from-red-700 via-orange-500 to-yellow-200",
  },
  visual: {
    icon: "👁️",
    label: "Visuel",
    tone: "info",
    frame: "border-cyan-300/20",
    iconBox: "border-cyan-300/25 bg-cyan-500/10 text-cyan-100",
    bar: "from-cyan-400 via-sky-300 to-orange-200",
  },
  auditory: {
    icon: "👂",
    label: "Auditif",
    tone: "info",
    frame: "border-purple-300/20",
    iconBox: "border-purple-300/25 bg-purple-500/12 text-purple-100",
    bar: "from-purple-500 via-fuchsia-300 to-orange-200",
  },
  respiratory: {
    icon: "🌫️",
    label: "Respiratoire",
    tone: "info",
    frame: "border-cyan-200/25",
    iconBox: "border-cyan-200/25 bg-cyan-500/10 text-cyan-100",
    bar: "from-cyan-300 via-slate-300 to-orange-200",
  },
  vibration: {
    icon: "〰️",
    label: "Vibrations",
    tone: "warning",
    frame: "border-amber-300/20",
    iconBox: "border-amber-300/25 bg-amber-500/12 text-amber-100",
    bar: "from-amber-400 via-orange-300 to-stone-200",
  },
  laser: {
    icon: "🔴",
    label: "Laser",
    tone: "danger",
    frame: "border-red-300/25",
    iconBox: "border-red-300/25 bg-red-500/12 text-red-100",
    bar: "from-red-600 via-rose-400 to-orange-200",
  },
  ultrasound: {
    icon: "📡",
    label: "Ultrasons",
    tone: "info",
    frame: "border-violet-300/20",
    iconBox: "border-violet-300/25 bg-violet-500/12 text-violet-100",
    bar: "from-violet-500 via-purple-300 to-cyan-200",
  },
  psychological: {
    icon: "🧠",
    label: "Psychologique",
    tone: "danger",
    frame: "border-fuchsia-300/20",
    iconBox: "border-fuchsia-300/25 bg-fuchsia-500/10 text-fuchsia-100",
    bar: "from-fuchsia-600 via-rose-400 to-orange-200",
  },
  storage: {
    icon: "🧯",
    label: "Stockage",
    tone: "warning",
    frame: "border-amber-300/25",
    iconBox: "border-amber-300/25 bg-amber-500/12 text-amber-100",
    bar: "from-amber-600 via-orange-400 to-yellow-200",
  },
  circulation: {
    icon: "🚧",
    label: "Circulation",
    tone: "warning",
    frame: "border-yellow-300/25",
    iconBox: "border-yellow-300/25 bg-yellow-500/10 text-yellow-100",
    bar: "from-yellow-500 via-amber-400 to-orange-300",
  },
  explosion: {
    icon: "💥",
    label: "Explosion",
    tone: "danger",
    frame: "border-red-300/30",
    iconBox: "border-red-300/30 bg-red-500/15 text-red-100",
    bar: "from-red-700 via-orange-500 to-yellow-200",
  },
  ergonomic: {
    icon: "🪑",
    label: "Ergonomie",
    tone: "success",
    frame: "border-emerald-300/20",
    iconBox: "border-emerald-300/25 bg-emerald-500/10 text-emerald-100",
    bar: "from-emerald-500 via-teal-300 to-amber-200",
  },
};

const levelTone: Record<RiskLevel, "warning" | "danger" | "success"> = {
  low: "success",
  medium: "warning",
  high: "danger",
};

const levelLabels: Record<RiskLevel, string> = {
  low: "Faible",
  medium: "Moyen",
  high: "Élevé",
};

const levelWidth: Record<RiskLevel, string> = {
  low: "w-1/3",
  medium: "w-2/3",
  high: "w-full",
};

export function RiskCard({ risk }: RiskCardProps) {
  const visual = categoryVisuals[risk.category];

  return (
    <Card className={`${visual.frame} group`}>
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div
            className={`flex h-12 w-12 items-center justify-center rounded-2xl border text-2xl shadow-[0_0_22px_rgba(249,115,22,0.12)] transition duration-200 group-hover:scale-[1.03] ${visual.iconBox}`}
          >
            {visual.icon}
          </div>

          <div className="flex flex-wrap justify-end gap-2">
            <Badge label={visual.label} tone={visual.tone} />
            <Badge label={`Risque ${levelLabels[risk.level]}`} tone={levelTone[risk.level]} />
          </div>
        </div>

        <div>
          <h2 className="text-lg font-bold text-orange-50">{risk.title}</h2>
          <p className="mt-1 text-sm leading-6 text-orange-100/75">
            {risk.shortDescription}
          </p>
        </div>

        <div className="space-y-1">
          <div className="flex justify-between text-[10px] font-black uppercase tracking-[0.2em] text-orange-100/45">
            <span>niveau</span>
            <span>{levelLabels[risk.level]}</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-[#090503]">
            <div className={`h-full rounded-full bg-linear-to-r ${visual.bar} ${levelWidth[risk.level]}`} />
          </div>
        </div>

        <div className="space-y-3 text-sm">
          <p className="rounded-2xl border border-red-400/20 bg-red-500/10 p-3 leading-6 text-red-100">
            <span className="font-bold">Danger : </span>
            {risk.danger}
          </p>
          <p className="rounded-2xl border border-emerald-400/20 bg-emerald-500/10 p-3 leading-6 text-emerald-100">
            <span className="font-bold">Bon réflexe : </span>
            {risk.goodReflex}
          </p>
        </div>
      </div>
    </Card>
  );
}