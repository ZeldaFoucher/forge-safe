// src/pages/ReflexesPage.tsx
import { ReflexCard } from "../components/pedagogy/ReflexCard";
import { Card } from "../components/ui/Card";
import { SectionTitle } from "../components/ui/SectionTitle";
import { reflexes } from "../data/reflexes";

export function ReflexesPage() {
  return (
    <>
      <SectionTitle
        title="Bons réflexes"
        subtitle="Savoir quoi faire rapidement face aux situations courantes d’atelier."
      />

      {reflexes.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {reflexes.map((reflex) => (
            <ReflexCard key={reflex.id} reflex={reflex} />
          ))}
        </div>
      ) : (
        <Card>Aucune fiche réflexe renseignée pour le moment.</Card>
      )}
    </>
  );
}