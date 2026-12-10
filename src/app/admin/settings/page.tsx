"use client";

import { useState, useEffect } from "react";
import AdminHeader from "@/components/admin/AdminHeader";
import { useSingleRow } from "@/hooks/useSupabase";

interface SiteSettings {
  id: string;
  site_name: string;
  site_description: string | null;
  email: string;
  phone: string;
  address: string;
  instagram: string | null;
  facebook: string | null;
  google_maps_url: string | null;
  horaires_note: string | null;
}

const defaultSettings: SiteSettings = {
  id: "default",
  site_name: "Kaizen Compagnie CBD",
  site_description: "Votre boutique CBD à Châtillon (92)",
  email: "contact@kaizen-cbd.fr",
  phone: "07 83 96 99 11",
  address: "5 Passage Charlot, 92320 Châtillon",
  instagram: null,
  facebook: null,
  google_maps_url: "https://maps.google.com/?q=5+Passage+Charlot+92320+Châtillon",
  horaires_note: "Horaires hors vacances et jours fériés",
};

export default function AdminSettingsPage() {
  const { data: settings, loading, update: updateSettings } = useSingleRow<SiteSettings>(
    "site_settings",
    defaultSettings
  );

  const [form, setForm] = useState(defaultSettings);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (settings) setForm({ ...defaultSettings, ...settings });
  }, [settings]);

  function set(key: keyof SiteSettings, value: string) {
    setForm(prev => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    await updateSettings(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  if (loading) {
    return (
      <>
        <AdminHeader title="Paramètres" description="Chargement…" />
        <div className="animate-pulse h-96 bg-beige rounded-xl" />
      </>
    );
  }

  const Field = ({ label, id, value, onChange, placeholder, type = "text" }: {
    label: string; id: keyof SiteSettings; value: string;
    onChange: (v: string) => void; placeholder?: string; type?: string;
  }) => (
    <div>
      <label className="block text-sm font-medium text-brown mb-1">{label}</label>
      <input
        type={type} value={value} onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-beige-dark bg-beige/50 px-4 py-3 text-brown focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
      />
    </div>
  );

  return (
    <>
      <AdminHeader title="Paramètres" description="Informations générales de la boutique" />

      {saved && (
        <div className="mb-4 rounded-lg bg-green-50 border border-green-200 px-4 py-3 text-sm text-green-700">
          ✅ Paramètres enregistrés.
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-beige-dark/30 space-y-4">
          <h2 className="font-semibold text-brown">Informations générales</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Nom de la boutique" id="site_name" value={form.site_name} onChange={v => set("site_name", v)} />
            <Field label="Email de contact" id="email" value={form.email} onChange={v => set("email", v)} type="email" />
            <Field label="Téléphone" id="phone" value={form.phone} onChange={v => set("phone", v)} placeholder="07 83 96 99 11" />
            <Field label="Adresse" id="address" value={form.address} onChange={v => set("address", v)} placeholder="5 Passage Charlot, 92320 Châtillon" />
          </div>
          <div>
            <label className="block text-sm font-medium text-brown mb-1">Description</label>
            <textarea
              value={form.site_description || ""} onChange={e => set("site_description", e.target.value)}
              rows={2} placeholder="Votre boutique CBD à Châtillon…"
              className="w-full rounded-xl border border-beige-dark bg-beige/50 px-4 py-3 text-brown focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-beige-dark/30 space-y-4">
          <h2 className="font-semibold text-brown">Réseaux & Liens</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Instagram" id="instagram" value={form.instagram || ""} onChange={v => set("instagram", v)} placeholder="https://instagram.com/…" />
            <Field label="Facebook" id="facebook" value={form.facebook || ""} onChange={v => set("facebook", v)} placeholder="https://facebook.com/…" />
            <Field label="Lien Google Maps" id="google_maps_url" value={form.google_maps_url || ""} onChange={v => set("google_maps_url", v)} placeholder="https://maps.google.com/…" />
            <Field label="Note horaires" id="horaires_note" value={form.horaires_note || ""} onChange={v => set("horaires_note", v)} placeholder="ex : Fermé les jours fériés" />
          </div>
        </div>

        <div className="flex justify-end">
          <button type="submit"
            className="rounded-xl bg-primary text-white px-8 py-3 font-medium hover:bg-primary-hover transition-colors cursor-pointer">
            Enregistrer
          </button>
        </div>
      </form>
    </>
  );
}
