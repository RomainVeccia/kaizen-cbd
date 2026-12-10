import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

// Client server-side avec service role — bypass RLS, reste côté serveur
const adminSupabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || "https://placeholder.supabase.co",
  process.env.SUPABASE_SERVICE_ROLE_KEY || "placeholder-service-role-key"
);

// Vérifie que le token de l'utilisateur est valide
async function verifyAuth(req: NextRequest): Promise<boolean> {
  const token = req.headers.get("Authorization")?.replace("Bearer ", "");
  if (!token) return false;
  const { data: { user } } = await adminSupabase.auth.getUser(token);
  return !!user;
}

// GET — lecture de tous les témoignages (admin voit tout)
export async function GET(req: NextRequest) {
  if (!(await verifyAuth(req))) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }
  const { data, error } = await adminSupabase
    .from("testimonials")
    .select("*")
    .order("sort_order", { ascending: true });
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json(data);
}

// POST — créer un témoignage
export async function POST(req: NextRequest) {
  if (!(await verifyAuth(req))) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }
  const body = await req.json();
  const { id: _id, ...payload } = body; // strip id vide
  const { data, error } = await adminSupabase
    .from("testimonials")
    .insert(payload)
    .select()
    .single();
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json(data);
}

// PATCH — modifier un témoignage
export async function PATCH(req: NextRequest) {
  if (!(await verifyAuth(req))) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }
  const { id, ...updates } = await req.json();
  if (!id) return NextResponse.json({ error: "id manquant" }, { status: 400 });
  const { data, error } = await adminSupabase
    .from("testimonials")
    .update(updates)
    .eq("id", id)
    .select()
    .single();
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json(data);
}

// DELETE — supprimer un témoignage
export async function DELETE(req: NextRequest) {
  if (!(await verifyAuth(req))) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }
  const { id } = await req.json();
  if (!id) return NextResponse.json({ error: "id manquant" }, { status: 400 });
  const { error } = await adminSupabase
    .from("testimonials")
    .delete()
    .eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ ok: true });
}
