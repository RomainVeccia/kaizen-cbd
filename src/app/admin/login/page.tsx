"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "@/lib/auth";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const { error } = await signIn(email, password);
    if (error) { setError("Email ou mot de passe incorrect"); setLoading(false); return; }
    router.push("/admin");
  }

  return (
    <div className="min-h-screen bg-beige flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="font-heading text-4xl text-primary">nomdetaboutique <span className="text-noir">CBD</span></h1>
          <p className="text-muted mt-2">Espace administration</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm p-8 space-y-6">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-brown mb-2">Email</label>
            <input
              id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)}
              required placeholder="admin@kaizen-cbd.fr"
              className="w-full rounded-xl border border-beige-dark bg-beige/50 px-4 py-3 text-brown placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-brown mb-2">Mot de passe</label>
            <input
              id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)}
              required placeholder="••••••••"
              className="w-full rounded-xl border border-beige-dark bg-beige/50 px-4 py-3 text-brown placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
            />
          </div>
          {error && <p className="text-red-600 text-sm bg-red-50 rounded-lg p-3">{error}</p>}
          <button
            type="submit" disabled={loading}
            className="w-full rounded-xl bg-primary text-white py-3 font-medium hover:bg-primary-hover transition-colors disabled:opacity-50 cursor-pointer"
          >
            {loading ? "Connexion…" : "Se connecter"}
          </button>
        </form>

        <p className="text-center mt-6 text-sm text-muted">
          <a href="/" className="hover:text-primary transition-colors">← Retour au site</a>
        </p>
      </div>
    </div>
  );
}
