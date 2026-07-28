// app/api/candidatures/route.js
//
// GET  /api/candidatures  -> liste toutes les candidatures
// POST /api/candidatures  -> crée une nouvelle candidature

import { NextResponse } from "next/server";
import { listerCandidatures, creerCandidature } from "@/lib/db";

export async function GET() {
  try {
    const candidatures = listerCandidatures();
    return NextResponse.json(candidatures);
  } catch (error) {
    return NextResponse.json({ erreur: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();

    if (!body.entreprise || !body.poste || !body.date_candidature) {
      return NextResponse.json(
        { erreur: "Les champs entreprise, poste et date_candidature sont obligatoires." },
        { status: 400 }
      );
    }

    const { id } = creerCandidature(body);
    return NextResponse.json({ id }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ erreur: error.message }, { status: 500 });
  }
}
