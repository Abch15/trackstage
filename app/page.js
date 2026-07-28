"use client";

import { useState, useEffect, useCallback } from "react";
import CandidatureForm from "@/components/CandidatureForm";
import CandidatureTable from "@/components/CandidatureTable";
import Dashboard from "@/components/Dashboard";

export default function Home() {
  const [candidatures, setCandidatures] = useState([]);
  const [candidatureAEditer, setCandidatureAEditer] = useState(null);
  const [chargement, setChargement] = useState(true);

  const chargerCandidatures = useCallback(async () => {
    setChargement(true);
    const res = await fetch("/api/candidatures");
    const data = await res.json();
    setCandidatures(data);
    setChargement(false);
  }, []);

  useEffect(() => {
    // Chargement initial des candidatures au montage du composant (appel API classique).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    chargerCandidatures();
  }, [chargerCandidatures]);

  async function handleSupprimer(id) {
    if (!confirm("Supprimer cette candidature ?")) return;
    await fetch(`/api/candidatures/${id}`, { method: "DELETE" });
    chargerCandidatures();
  }

  function handleSauvegarde() {
    setCandidatureAEditer(null);
    chargerCandidatures();
  }

  return (
    <main className="min-h-screen bg-slate-100 py-10 px-4">
      <div className="max-w-5xl mx-auto flex flex-col gap-8">
        <header>
          <h1 className="text-3xl font-bold text-slate-800">📋 TrackStage</h1>
          <p className="text-slate-500">Suivi de mes candidatures de stage</p>
        </header>

        <Dashboard candidatures={candidatures} />

        <CandidatureForm
          candidatureAEditer={candidatureAEditer}
          onSauvegarde={handleSauvegarde}
          onAnnuler={() => setCandidatureAEditer(null)}
        />

        {chargement ? (
          <p className="text-center text-slate-500">Chargement...</p>
        ) : (
          <CandidatureTable
            candidatures={candidatures}
            onEditer={setCandidatureAEditer}
            onSupprimer={handleSupprimer}
          />
        )}
      </div>
    </main>
  );
}
