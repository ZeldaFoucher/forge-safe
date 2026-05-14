import type { QuizTheme } from "../../types/quiz";
import { Button } from "../ui/Button";
import { Card } from "../ui/Card";

interface QuizThemeCardProps {
  theme: QuizTheme;
  onStart: (theme: QuizTheme) => void;
}

const colorStyles: Record<QuizTheme["color"], string> = {
  orange: "border-orange-400/30 bg-orange-500/10 text-orange-100",
  amber: "border-amber-400/30 bg-amber-500/10 text-amber-100",
  emerald: "border-emerald-400/30 bg-emerald-500/10 text-emerald-100",
  rose: "border-rose-400/30 bg-rose-500/10 text-rose-100",
  cyan: "border-cyan-400/30 bg-cyan-500/10 text-cyan-100",
  slate: "border-orange-200/15 bg-[#090503]/50 text-orange-100",
};

export function QuizThemeCard({ theme, onStart }: QuizThemeCardProps) {
  return (
    <Card className="flex h-full flex-col gap-6">
      <div className="flex flex-1 flex-col gap-4">
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border text-2xl shadow-[0_0_22px_rgba(249,115,22,0.12)] ${colorStyles[theme.color]}`}
        >
          {theme.icon}
        </div>

        <div className="space-y-2">
          <h2 className="text-lg font-bold leading-7 text-orange-50">
            {theme.title}
          </h2>
          <p className="text-sm leading-7 text-orange-100/70">
            {theme.description}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 pt-1">
          {theme.contentTags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-orange-200/15 bg-[#090503]/45 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-orange-100/65"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <Button type="button" className="mt-auto w-fit" onClick={() => onStart(theme)}>
        Lancer le module
      </Button>
    </Card>
  );
}