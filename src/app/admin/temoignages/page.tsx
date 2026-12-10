"use client";

import { useState, useEffect, useCallback } from "react";
import AdminHeader from "@/components/admin/AdminHeader";
import { demoTestimonials } from "@/lib/demo-data";
import { supabase } from "@/lib/supabase";

interface Testimonial {
  id: string;
  name: string;
  text: string;
  rating: number;
  date: string;
  is_published: boolean;
  sort_order: number;
  show_on_home: boolean;
}

const DEMO_MODE = process.env.NEXT_PUBLIC_DEMO_MODE === "true";

async function getAuthHeader(): Promise<string | null> {
  const { data: { session } } = await supabase.auth.getSession();
  return session ? `Bearer ${session.access_token}` : null;
}

export default function AdminTestimonialsPage() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>(demoTestimonials as Testimonial[]);
  const [loading, setLoading] = useState(!DEMO_MODE);
  const [editing, setEditing] = useState<Testimonial | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const fetchTestimonials = useCallback(async () => {
    if (DEMO_MODE) {
      setTestimonials(demoTestimonials as Testimonial[]);
      setLoading(false);
      return;
    }
    const auth = await getAuthHeader();
    if (!auth) {
      setLoading(false);
      return;
    }
    const res = await fetch("/api/admin/testimonials", {
      headers: { Authorization: auth },
    });
    const data = await res.json();
    setTestimonials(Array.isArray(data) ? data : demoTestimonials as Testimonial[]);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchTestimonials();
  }, [fetchTestimonials]);

  async function handleSave(t: Testimonial) {
    setSaveError(null);
    setSaveSuccess(false);

    if (DEMO_MODE) {
      if (editing) {
        setTestimonials((prev) => prev.map((x) => (x.id === editing.id ? { ...x, ...t } : x)));
      } else {
        setTestimonials((prev) => [{ ...t, id: Date.now().toString() }, ...prev]);
      }
      setSaveSuccess(true);
      setEditing(null);
      setShowForm(false);
      setTimeout(() => setSaveSuccess(false), 3000);
      return;
    }

    const auth = await getAuthHeader();
    if (!auth) {
      setSaveError("Session expirée. Veuillez vous reconnecter.");
      return;
    }

    const method = editing ? "PATCH" : "POST";
    const body = editing ? { ...t, id: editing.id } : t;

    const res = await fetch("/api/admin/testimonials", {
      method,
      headers: { "Content-Type": "application/json", Authorization: auth },
      body: JSON.stringify(body),
    });
    const data = await res.json();

    if (!res.ok) {
      setSaveError(data.error || "Erreur lors de l'enregistrement.");
      return;
    }

    setSaveSuccess(true);
    setEditing(null);
    setShowForm(false);
    await fetchTestimonials();
    setTimeout(() => setSaveSuccess(false), 3000);
  }

  async function toggleHomeDisplay(t: Testimonial) {
    const newVal = !t.show_on_home;
    setTestimonials((prev) => prev.map((x) => x.id === t.id ? { ...x, show_on_home: newVal } : x));
    if (DEMO_MODE) return;
    const auth = await getAuthHeader();
    if (!auth) return;
    await fetch("/api/admin/testimonials", {
      method: "PATCH",
      headers: { "Content-Type": "application/json", Authorization: auth },
      body: JSON.stringify({ id: t.id, show_on_home: newVal }),
    });
  }

  async function handleDelete(id: string) {
    if (!confirm("Supprimer ce témoignage ?")) return;

    if (DEMO_MODE) {
      setTestimonials((prev) => prev.filter((x) => x.id !== id));
      return;
    }

    const auth = await getAuthHeader();
    if (!auth) return;

    await fetch("/api/admin/testimonials", {
      method: "DELETE",
      headers: { "Content-Type": "application/json", Authorization: auth },
      body: JSON.stringify({ id }),
    });
    await fetchTestimonials();
  }

  if (loading) {
    return <p className="text-muted text-sm">Chargement…</p>;
  }

  return (
    <>
      <AdminHeader
        title="Témoignages"
        description={`${testimonials.length} témoignage(s)`}
        action={
          <button
            onClick={() => {
              setEditing(null);
              setShowForm(true);
            }}
            className="rounded-xl bg-primary text-white px-5 py-2.5 text-sm font-medium hover:bg-primary-hover transition-colors cursor-pointer"
          >
            + Ajouter un témoignage
          </button>
        }
      />

      {saveSuccess && (
        <div className="mb-4 rounded-lg bg-green-50 border border-green-200 px-4 py-3 text-sm text-green-700">
          ✅ Témoignage enregistré avec succès.
        </div>
      )}

      {showForm && (
        <TestimonialForm
          testimonial={editing}
          onSave={handleSave}
          onCancel={() => {
            setShowForm(false);
            setEditing(null);
            setSaveError(null);
          }}
          saveError={saveError}
        />
      )}

      <div className="space-y-3">
        {testimonials.map((t) => (
          <div
            key={t.id}
            className="bg-white rounded-xl p-5 shadow-sm border border-beige-dark/30"
          >
            <div className="flex items-start gap-4">
              <div className="h-10 w-10 rounded-full bg-terracotta-light flex items-center justify-center text-white font-medium text-sm shrink-0">
                {t.name[0]}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-medium text-brown">{t.name}</h3>
                  <span className="text-xs text-muted">{t.date}</span>
                  <span className="text-yellow-500">{"★".repeat(t.rating)}</span>
                </div>
                <p className="text-sm text-muted mt-1 italic">
                  &ldquo;{t.text}&rdquo;
                </p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <button
                  onClick={() => toggleHomeDisplay(t)}
                  title={t.show_on_home ? "Retirer de l'accueil" : "Afficher sur l'accueil"}
                  className={`text-xs px-2.5 py-1 rounded-full border font-medium transition-colors cursor-pointer ${
                    t.show_on_home
                      ? "bg-primary/10 border-primary text-primary"
                      : "bg-beige border-beige-dark text-muted hover:border-primary/40"
                  }`}
                >
                  🏠 Accueil
                </button>
                <button
                  onClick={() => {
                    setEditing(t);
                    setShowForm(true);
                  }}
                  className="text-sm text-primary hover:underline cursor-pointer"
                >
                  Modifier
                </button>
                <button
                  onClick={() => handleDelete(t.id)}
                  className="text-sm text-red-500 hover:underline cursor-pointer"
                >
                  Supprimer
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function TestimonialForm({
  testimonial,
  onSave,
  onCancel,
  saveError,
}: {
  testimonial: Testimonial | null;
  onSave: (t: Testimonial) => void;
  onCancel: () => void;
  saveError: string | null;
}) {
  const [name, setName] = useState(testimonial?.name || "");
  const [text, setText] = useState(testimonial?.text || "");
  const [rating, setRating] = useState(testimonial?.rating || 5);
  const [date, setDate] = useState(testimonial?.date || "2024");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSave({
      id: testimonial?.id || "",
      name,
      text,
      rating,
      date,
      is_published: true,
      sort_order: testimonial?.sort_order || 0,
      show_on_home: testimonial?.show_on_home || false,
    });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl p-6 shadow-sm border border-beige-dark/30 mb-6 space-y-4"
    >
      <h3 className="font-bold text-brown">
        {testimonial ? "Modifier le témoignage" : "Nouveau témoignage"}
      </h3>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className="block text-sm font-medium text-brown mb-1">Nom</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full rounded-lg border border-beige-dark px-4 py-2.5 text-brown focus:outline-none focus:ring-2 focus:ring-primary/30"
            placeholder="Marie L."
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-brown mb-1">Date</label>
          <input
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full rounded-lg border border-beige-dark px-4 py-2.5 text-brown focus:outline-none focus:ring-2 focus:ring-primary/30"
            placeholder="2024"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-brown mb-1">Note (1-5)</label>
          <select
            value={rating}
            onChange={(e) => setRating(Number(e.target.value))}
            className="w-full rounded-lg border border-beige-dark px-4 py-2.5 text-brown focus:outline-none focus:ring-2 focus:ring-primary/30"
          >
            {[5, 4, 3, 2, 1].map((n) => (
              <option key={n} value={n}>
                {"★".repeat(n)} ({n}/5)
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-brown mb-1">Témoignage</label>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          required
          rows={3}
          className="w-full rounded-lg border border-beige-dark px-4 py-2.5 text-brown focus:outline-none focus:ring-2 focus:ring-primary/30"
          placeholder="Ce que la famille a dit..."
        />
      </div>

      {saveError && (
        <div className="rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
          ❌ {saveError}
        </div>
      )}

      <div className="flex gap-3">
        <button
          type="submit"
          className="rounded-lg bg-primary text-white px-5 py-2.5 text-sm font-medium hover:bg-primary-hover transition-colors cursor-pointer"
        >
          {testimonial ? "Enregistrer" : "Créer"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border border-beige-dark px-5 py-2.5 text-sm text-muted hover:bg-beige-dark/50 transition-colors cursor-pointer"
        >
          Annuler
        </button>
      </div>
    </form>
  );
}
