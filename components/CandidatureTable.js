"use client";

const COULEURS_STATUT = {
  "Postulé": "bg-slate-100 text-slate-700",
  "Entretien": "bg-amber-100 text-amber-700",
  "Accepté": "bg-emerald-100 text-emerald-700",
  "Refusé": "bg-red-100 text-red-700",
};

export default function CandidatureTable({ candidatures, onEditer, onSupprimer }) {
  if (candidatures.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow p-8 text-center text-slate-500">
        Aucune candidature pour le moment. Ajoute ta première candidature ci-dessus !
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-slate-50 text-slate-600 text-left">
          <tr>
            <th className="px-4 py-3">Entreprise</th>
            <th className="px-4 py-3">Poste</th>
            <th className="px-4 py-3">Statut</th>
            <th className="px-4 py-3">Date</th>
            <th className="px-4 py-3">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {candidatures.map((c) => (
            <tr key={c.id} className="hover:bg-slate-50">
              <td className="px-4 py-3 font-medium text-slate-800">{c.entreprise}</td>
              <td className="px-4 py-3 text-slate-600">{c.poste}</td>
              <td className="px-4 py-3">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${COULEURS_STATUT[c.statut] || "bg-slate-100"}`}>
                  {c.statut}
                </span>
              </td>
              <td className="px-4 py-3 text-slate-500">{c.date_candidature}</td>
              <td className="px-4 py-3 flex gap-3">
                <button
                  onClick={() => onEditer(c)}
                  className="text-blue-600 hover:underline"
                >
                  Modifier
                </button>
                <button
                  onClick={() => onSupprimer(c.id)}
                  className="text-red-600 hover:underline"
                >
                  Supprimer
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
