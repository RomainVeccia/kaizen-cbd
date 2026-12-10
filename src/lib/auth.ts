"use client";

import { supabase } from "./supabase";

const isDemoMode = process.env.NEXT_PUBLIC_DEMO_MODE === "true";

// Connexion email/password
export async function signIn(email: string, password: string) {
  // Mode démo : accepte n'importe quel login
  if (isDemoMode) {
    return { user: { email, id: "demo-user" }, error: null };
  }

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  return { user: data?.user, error };
}

// Déconnexion
export async function signOut() {
  if (isDemoMode) return;
  await supabase.auth.signOut();
}

// Vérifier si l'utilisateur est connecté
export async function getUser() {
  if (isDemoMode) {
    return { email: "demo@joannedoula.fr", id: "demo-user" };
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user;
}
