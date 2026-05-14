import type { ReflexSheet } from "../../types/pedagogy";
import { Card } from "../ui/Card";

interface ReflexCardProps {
  reflex: ReflexSheet;
}

export function ReflexCard({ reflex }: ReflexCardProps) {
  return (
    <Card>
      <div className="space-y-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-50">{reflex.title}</h2>
          <p className="mt-1 text-sm text-slate-300">{reflex.situation}</p>
        </div>

        <ol className="list-inside list-decimal space-y-1 text-sm text-slate-200">
          {reflex.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>

        {reflex.warning ? (
          <p className="rounded-xl bg-orange-500/10 p-3 text-sm text-orange-100">
            {reflex.warning}
          </p>
        ) : null}
      </div>
    </Card>
  );
}