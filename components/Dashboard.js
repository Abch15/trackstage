"use client";

const STATUTS = [
  { cle: "Postulé", couleur: "bg-slate-500" },
  { cle: "Entretien", couleur: "bg-amber-500" },
  { cle: "Accepté", couleur: "bg-emerald-500" },
  { cle: "Refusé", couleur: "bg-red-500" },
];

export default function Dashboard({ candidatures }) {
  const total = candidatures.length;

  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
      <div className="bg-white rounded-xl shadow p-4 text-center">
        <p className="text-2xl font-bold text-slate-800">{total}</p>
        <p className="text-sm text-slate-500">Total</p>
      </div>
      {STATUTS.map(({ cle, couleur }) => {
        const count = candidatures.filter((c) => c.statut === cle).length;
        return (
          <div key={cle} className="bg-white rounded-xl shadow p-4 text-center">
            <p className="text-2xl font-bold text-slate-800">{count}</p>
            <p className="text-sm text-slate-500 flex items-center justify-center gap-1">
              <span className={`w-2 h-2 rounded-full ${couleur}`}></span>
              {cle}
            </p>
          </div>
        );
      })}
    </div>
  );
}
