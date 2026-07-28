"use client";

import { useState, useEffect } from "react";

const STATUTS = ["Postulé", "Entretien", "Accepté", "Refusé"];

const CANDIDATURE_VIDE = {
  entreprise: "",
  poste: "",
  statut: "Postulé",
  date_candidature: new Date().toISOString().slice(0, 10),
  lien_offre: "",
  notes: "",
};

export default function CandidatureForm({ candidatureAEditer, onSauvegarde, onAnnuler }) {
  const [form, setForm] = useState(candidatureAEditer || CANDIDATURE_VIDE);

  // Si l'utilisateur clique sur "Modifier" une autre ligne pendant que le
  // formulaire est ouvert, on resynchronise le formulaire avec la nouvelle candidature.
  const idEnCours = candidatureAEditer?.id ?? null;
  useEffect(() => {
    // Resynchronise le formulaire quand l'utilisateur choisit une autre candidature à éditer.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setForm(candidatureAEditer || CANDIDATURE_VIDE);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idEnCours]);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (candidatureAEditer) {
      await fetch(`/api/candidatures/${candidatureAEditer.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    } else {
      await fetch("/api/candidatures", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    }

    setForm(CANDIDATURE_VIDE);
    onSauvegarde();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl shadow p-6 grid grid-cols-1 md:grid-cols-2 gap-4"
    >
      <h2 className="md:col-span-2 text-lg font-semibold text-slate-800">
        {candidatureAEditer ? "Modifier la candidature" : "Nouvelle candidature"}
      </h2>

      <div>
        <label className="block text-sm font-medium text-slate-600 mb-1">Entreprise</label>
        <input
          name="entreprise"
          value={form.entreprise}
          onChange={handleChange}
          required
          className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="ex: Iziry"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-600 mb-1">Poste</label>
        <input
          name="poste"
          value={form.poste}
          onChange={handleChange}
          required
          className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="ex: Stagiaire IA / GenAI"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-600 mb-1">Statut</label>
        <select
          name="statut"
          value={form.statut}
          onChange={handleChange}
          className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {STATUTS.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-600 mb-1">Date de candidature</label>
        <input
          type="date"
          name="date_candidature"
          value={form.date_candidature}
          onChange={handleChange}
          required
          className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="md:col-span-2">
        <label className="block text-sm font-medium text-slate-600 mb-1">Lien de l&apos;offre</label>
        <input
          name="lien_offre"
          value={form.lien_offre}
          onChange={handleChange}
          className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="https://..."
        />
      </div>

      <div className="md:col-span-2">
        <label className="block text-sm font-medium text-slate-600 mb-1">Notes</label>
        <textarea
          name="notes"
          value={form.notes}
          onChange={handleChange}
          rows={2}
          className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Contact, relance prévue, remarques..."
        />
      </div>

      <div className="md:col-span-2 flex gap-3">
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          {candidatureAEditer ? "Enregistrer les modifications" : "Ajouter la candidature"}
        </button>
        {candidatureAEditer && (
          <button
            type="button"
            onClick={onAnnuler}
            className="border border-slate-300 px-4 py-2 rounded-lg hover:bg-slate-50 transition"
          >
            Annuler
          </button>
        )}
      </div>
    </form>
  );
}
