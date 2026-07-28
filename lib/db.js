// lib/db.js
//
// Connexion à la base de données SQLite via le module natif node:sqlite
// (intégré à Node.js depuis la version 22, aucune dépendance externe à compiler).
//
// Le fichier de base de données (trackstage.db) est créé automatiquement
// à la racine du projet au premier lancement.

import { DatabaseSync } from "node:sqlite";
import path from "path";

const DB_PATH = path.join(process.cwd(), "trackstage.db");

let db;

function getDb() {
  if (!db) {
    db = new DatabaseSync(DB_PATH);
    db.exec(`
      CREATE TABLE IF NOT EXISTS candidatures (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        entreprise TEXT NOT NULL,
        poste TEXT NOT NULL,
        statut TEXT NOT NULL DEFAULT 'Postulé',
        date_candidature TEXT NOT NULL,
        lien_offre TEXT,
        notes TEXT,
        created_at TEXT NOT NULL DEFAULT (datetime('now'))
      )
    `);
  }
  return db;
}

// ---------- Requêtes CRUD ----------

export function listerCandidatures() {
  const database = getDb();
  const stmt = database.prepare(
    "SELECT * FROM candidatures ORDER BY date_candidature DESC, id DESC"
  );
  return stmt.all();
}

export function creerCandidature({ entreprise, poste, statut, date_candidature, lien_offre, notes }) {
  const database = getDb();
  const stmt = database.prepare(`
    INSERT INTO candidatures (entreprise, poste, statut, date_candidature, lien_offre, notes)
    VALUES (?, ?, ?, ?, ?, ?)
  `);
  const result = stmt.run(
    entreprise,
    poste,
    statut || "Postulé",
    date_candidature,
    lien_offre || null,
    notes || null
  );
  return { id: Number(result.lastInsertRowid) };
}

export function modifierCandidature(id, { entreprise, poste, statut, date_candidature, lien_offre, notes }) {
  const database = getDb();
  const stmt = database.prepare(`
    UPDATE candidatures
    SET entreprise = ?, poste = ?, statut = ?, date_candidature = ?, lien_offre = ?, notes = ?
    WHERE id = ?
  `);
  stmt.run(entreprise, poste, statut, date_candidature, lien_offre || null, notes || null, id);
}

export function supprimerCandidature(id) {
  const database = getDb();
  const stmt = database.prepare("DELETE FROM candidatures WHERE id = ?");
  stmt.run(id);
}
