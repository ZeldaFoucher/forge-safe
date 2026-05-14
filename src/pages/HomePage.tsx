// src/pages/HomePage.tsx
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import type { PageId } from "../types/navigation";

interface HomePageProps {
  onNavigate: (pageId: PageId) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-4xl border border-orange-300/20 bg-[#160d08] p-6 shadow-[0_30px_90px_rgba(9,5,3,0.65)] md:p-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(249,115,22,0.24),transparent_22rem),radial-gradient(circle_at_80%_10%,rgba(245,158,11,0.14),transparent_18rem),linear-gradient(135deg,rgba(255,237,213,0.04),transparent_45%)]" />

        <div className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-transparent via-orange-400/70 to-transparent" />

        <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full border border-orange-300/10" />

        <div className="relative flex min-h-95 items-center">
          <div className="max-w-4xl space-y-6">
            <div className="space-y-4">
              <h1 className="text-4xl font-black tracking-tight text-orange-50 md:text-7xl">
                Vois le danger avant qu’il ne devienne un accident.
              </h1>

              <p className="max-w-2xl text-base leading-7 text-orange-100/75 md:text-lg">
                FORGE SAFE transforme la vigilance en réflexe :
                observer le poste, comprendre le risque,
                choisir le bon geste.
              </p>
            </div>

            <Button
              type="button"
              onClick={() => onNavigate("risks")}
            >
              Commencer l’exploration
            </Button>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <Card className="border-orange-400/25">
          <div className="space-y-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-orange-300/25 bg-orange-500/15 text-2xl">
              👁️
            </div>

            <h2 className="text-lg font-bold text-orange-50">
              Observer
            </h2>

            <p className="text-sm leading-6 text-orange-100/70">
              Repérer une flamme, un outil instable,
              un flacon non identifié ou un poste encombré.
            </p>
          </div>
        </Card>

        <Card className="border-amber-400/25">
          <div className="space-y-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-amber-300/25 bg-amber-500/15 text-2xl">
              ⚠️
            </div>

            <h2 className="text-lg font-bold text-orange-50">
              Comprendre
            </h2>

            <p className="text-sm leading-6 text-orange-100/70">
              Relier le danger à une conséquence concrète :
              brûlure, projection, inhalation,
              chute ou erreur.
            </p>
          </div>
        </Card>

        <Card className="border-emerald-400/20">
          <div className="space-y-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-emerald-300/25 bg-emerald-500/15 text-2xl">
              ✅
            </div>

            <h2 className="text-lg font-bold text-orange-50">
              Agir
            </h2>

            <p className="text-sm leading-6 text-orange-100/70">
              S’arrêter, protéger, alerter, vérifier :
              des gestes simples pour sécuriser l’atelier.
            </p>
          </div>
        </Card>
      </section>

      <section>
        <Card className="mx-auto max-w-4xl border-orange-400/25">
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-orange-50">
              Objectifs pédagogiques
            </h2>

            <ul className="grid grid-cols-1 gap-3 text-sm text-orange-100/75 sm:grid-cols-2">
              <li className="rounded-2xl bg-[#090503]/45 p-3">
                Identifier les situations à risque fréquentes.
              </li>

              <li className="rounded-2xl bg-[#090503]/45 p-3">
                Comprendre le rôle des protections.
              </li>

              <li className="rounded-2xl bg-[#090503]/45 p-3">
                Adopter les bons réflexes en cas de doute.
              </li>

              <li className="rounded-2xl bg-[#090503]/45 p-3">
                Développer une attention active au poste.
              </li>
            </ul>
          </div>
        </Card>
      </section>
    </div>
  );
}