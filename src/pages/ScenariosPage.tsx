// src/pages/ScenariosPage.tsx
import { Card } from "../components/ui/Card";
import { SectionTitle } from "../components/ui/SectionTitle";
import { scenarios } from "../data/scenarios";

export function ScenariosPage() {
  return (
    <>
      <SectionTitle
        title="Scénarios"
        subtitle="Observer une situation, repérer le risque et comprendre le bon choix."
      />

      {scenarios.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {scenarios.map((scenario) => (
            <Card key={scenario.id}>
              <div className="space-y-3">
                <div>
                  <h2 className="text-lg font-semibold text-slate-50">
                    {scenario.title}
                  </h2>
                  <p className="mt-1 text-sm text-slate-300">
                    {scenario.context}
                  </p>
                </div>

                <p className="text-sm font-medium text-orange-300">
                  {scenario.question}
                </p>

                <ul className="space-y-2">
                  {scenario.options.map((option, index) => (
                    <li
                      key={`${scenario.id}-${index}`}
                      className="rounded-xl bg-slate-800 px-3 py-2 text-sm text-slate-200"
                    >
                      {option}
                    </li>
                  ))}
                </ul>

                <p className="text-sm text-slate-400">
                  Correction prévue dans une phase interactive ultérieure.
                </p>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card>Aucun scénario renseigné pour le moment.</Card>
      )}
    </>
  );
}