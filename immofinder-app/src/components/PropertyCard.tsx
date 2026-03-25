import { PropertyAnalysis } from "@/lib/types";

const verdictStyles: Record<PropertyAnalysis["verdict"], string> = {
  GO: "bg-emerald-100 text-emerald-800",
  "GO CONDITIONNEL": "bg-lime-100 text-lime-800",
  DISCUTABLE: "bg-amber-100 text-amber-800",
  "NO GO": "bg-rose-100 text-rose-800"
};

export function PropertyCard({ property }: { property: PropertyAnalysis }) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">{property.title}</h3>
          <p className="text-sm text-slate-600">
            {property.city} — {property.neighborhood}
          </p>
        </div>
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${verdictStyles[property.verdict]}`}>
          {property.verdict}
        </span>
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-slate-700 md:grid-cols-4">
        <div>
          <dt className="text-slate-500">Prix</dt>
          <dd className="font-medium">{property.price.toLocaleString("fr-FR")} EUR</dd>
        </div>
        <div>
          <dt className="text-slate-500">Prix/m2</dt>
          <dd className="font-medium">{property.pricePerSqm.toLocaleString("fr-FR")} EUR</dd>
        </div>
        <div>
          <dt className="text-slate-500">Rdt brut</dt>
          <dd className="font-medium">{property.grossYield.toFixed(1)}%</dd>
        </div>
        <div>
          <dt className="text-slate-500">Rdt net-net</dt>
          <dd className="font-medium">{property.netNetYield > 0 ? `${property.netNetYield.toFixed(1)}%` : "N/A"}</dd>
        </div>
      </dl>

      <div className="mt-4 rounded-lg bg-slate-50 p-3 text-sm">
        <p className="font-medium text-slate-800">Prix cible : {property.targetPrice}</p>
        <p className="mt-1 text-slate-600">Charges copro : {property.coproChargesMonthly.toLocaleString("fr-FR")} EUR/mois</p>
      </div>

      <div className="mt-4">
        <p className="text-sm font-semibold text-slate-800">Red flags</p>
        <ul className="mt-2 space-y-1 text-sm text-slate-700">
          {property.redFlags.map((flag) => (
            <li key={flag}>• {flag}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}
