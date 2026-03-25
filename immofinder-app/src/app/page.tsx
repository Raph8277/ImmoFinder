import { KpiCard } from "@/components/KpiCard";
import { PropertyCard } from "@/components/PropertyCard";
import { properties } from "@/lib/sample-data";

const actionable = properties.filter((property) => property.verdict !== "NO GO");
const averageNetNet = actionable.reduce((sum, property) => sum + property.netNetYield, 0) / actionable.length;

export default function Home() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-8 md:px-6 lg:px-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 md:text-4xl">ImmoFinder</h1>
        <p className="mt-2 text-slate-600">Analyse immobilière rationnelle — Chartres, Châteaudun, Eure-et-Loir</p>
      </header>

      <section className="grid gap-4 md:grid-cols-4">
        <KpiCard label="Biens analysés" value={`${properties.length}`} />
        <KpiCard
          label="GO / GO conditionnel"
          value={`${properties.filter((property) => property.verdict === "GO" || property.verdict === "GO CONDITIONNEL").length}`}
        />
        <KpiCard label="NO GO" value={`${properties.filter((property) => property.verdict === "NO GO").length}`} />
        <KpiCard label="Rdt net-net moyen" value={`${averageNetNet.toFixed(1)}%`} hint="Hors actifs non pilotables" />
      </section>

      <section className="mt-8 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-900">Plan d'action prioritaire</h2>
        <ol className="mt-3 space-y-2 text-sm text-slate-700">
          <li>1. Instruire le T4 62m2 à Châteaudun (PV AG, détail charges, travaux).</li>
          <li>2. Négocier agressivement les actifs à charges élevées (décote 15-25%).</li>
          <li>3. Écarter les produits LMNP résidence services non pilotables.</li>
        </ol>
      </section>

      <section className="mt-8 grid gap-4">
        {properties.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </section>
    </main>
  );
}
