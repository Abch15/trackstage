# 📋 TrackStage — Suivi de Candidatures de Stage

Application web full-stack pour suivre ses candidatures de stage : ajout, modification,
suppression, et tableau de bord avec statistiques par statut.

Projet de démonstration couvrant les compétences full-stack demandées dans les offres de
développement web (React, Next.js, Node.js, API REST, base de données).

## Aperçu des fonctionnalités

- ✅ Ajouter une candidature (entreprise, poste, statut, date, lien de l'offre, notes)
- ✅ Modifier / supprimer une candidature existante
- ✅ Tableau de bord avec compteurs par statut (Postulé / Entretien / Accepté / Refusé)
- ✅ Persistance des données en base SQL (SQLite)

## Stack technique

| Couche         | Technologie |
|----------------|-------------|
| Frontend       | React (Next.js, App Router) |
| Style          | Tailwind CSS |
| Backend / API  | Next.js API Routes (Node.js) — routes REST |
| Base de données| SQLite via le module natif `node:sqlite` (Node.js 22+) |

### Pourquoi SQLite plutôt que MongoDB/Postgres ?

Pour que le projet fonctionne **immédiatement, sans créer de compte externe ni configurer
de base de données à distance**. `node:sqlite` est un module natif de Node.js (depuis la
version 22) : aucune compilation, aucune dépendance fragile, un simple fichier `.db` créé
automatiquement au premier lancement.

Le code des requêtes est isolé dans `lib/db.js` : passer à PostgreSQL ou MongoDB plus tard
ne demanderait de modifier que ce seul fichier.

## Structure du projet

```
trackstage/
├── app/
│   ├── api/
│   │   └── candidatures/
│   │       ├── route.js          # GET (liste) / POST (créer)
│   │       └── [id]/route.js     # PUT (modifier) / DELETE (supprimer)
│   ├── layout.js
│   ├── page.js                    # Page principale
│   └── globals.css
├── components/
│   ├── CandidatureForm.js         # Formulaire d'ajout/édition
│   ├── CandidatureTable.js        # Tableau des candidatures
│   └── Dashboard.js               # Statistiques par statut
├── lib/
│   └── db.js                      # Connexion + requêtes SQL
└── package.json
```

## Installation et lancement

**Prérequis : Node.js 22 ou plus récent** (nécessaire pour `node:sqlite`).

```bash
git clone https://github.com/abch15/trackstage.git
cd trackstage
npm install
npm run dev
```

Ouvre [http://localhost:3000](http://localhost:3000) — le fichier `trackstage.db` est créé
automatiquement au premier lancement, aucune configuration nécessaire.

## Build de production

```bash
npm run build
npm run start
```

## Déploiement

⚠️ **Note importante sur SQLite en production** : les plateformes serverless comme Vercel
utilisent un système de fichiers éphémère — le fichier `trackstage.db` serait réinitialisé
à chaque redéploiement. Pour une mise en ligne avec persistance réelle, deux options :

1. **Déploiement simple (démo uniquement)** : Vercel — fonctionne très bien pour montrer
   l'interface, mais les données ne persistent pas entre les déploiements.
2. **Déploiement avec persistance** : remplacer SQLite par une base gérée gratuite comme
   [Neon](https://neon.tech) (Postgres) ou [Turso](https://turso.tech) (SQLite distribué),
   en adaptant uniquement `lib/db.js`.

## Pistes d'amélioration

- Authentification (pour un usage multi-utilisateurs)
- Filtres et recherche dans le tableau
- Export CSV des candidatures
- Rappels/notifications de relance automatiques
- Graphique d'évolution des candidatures dans le temps (recharts)

---

Projet réalisé par **Abderrahman Chakouri** — Étudiant en Génie Informatique à l'ENSIAS.
