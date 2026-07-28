// app/api/candidatures/[id]/route.js
//
// PUT    /api/candidatures/:id  -> met à jour une candidature
// DELETE /api/candidatures/:id  -> supprime une candidature

import { NextResponse } from "next/server";
import { modifierCandidature, supprimerCandidature } from "@/lib/db";

export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const body = await request.json();
    modifierCandidature(Number(id), body);
    return NextResponse.json({ succes: true });
  } catch (error) {
    return NextResponse.json({ erreur: error.message }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = await params;
    supprimerCandidature(Number(id));
    return NextResponse.json({ succes: true });
  } catch (error) {
    return NextResponse.json({ erreur: error.message }, { status: 500 });
  }
}
