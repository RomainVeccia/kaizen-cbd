"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import AdminHeader from "@/components/admin/AdminHeader";
import { useTable } from "@/hooks/useSupabase";
import { supabase } from "@/lib/supabase";

interface GalleryItem {
  id: string;
  title: string;
  description: string;
  image_url: string;
  alt_text: string;
  is_published: boolean;
  sort_order: number;
}

export default function AdminGaleriePage() {
  const { data: items, loading, create, remove, refresh } = useTable<GalleryItem>(
    "gallery_items", [], { orderBy: "sort_order", orderAsc: true }
  );
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [preview, setPreview] = useState<string>("");
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    setFile(f);
    setPreview(URL.createObjectURL(f));
  }

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!file) return;

    setUploading(true);

    try {
      // Upload vers Supabase Storage
      const ext = file.name.split(".").pop();
      const fileName = `${Date.now()}.${ext}`;
      const { error: uploadError } = await supabase.storage
        .from("gallery")
        .upload(fileName, file);

      if (uploadError) {
        alert("Erreur upload : " + uploadError.message);
        setUploading(false);
        return;
      }

      // Obtenir l'URL publique
      const { data: urlData } = supabase.storage
        .from("gallery")
        .getPublicUrl(fileName);

      // Sauvegarder dans la table
      await create({
        title,
        description,
        image_url: urlData.publicUrl,
        alt_text: title,
        is_published: true,
        sort_order: items.length,
      } as Partial<GalleryItem>);

      // Reset
      setTitle("");
      setDescription("");
      setPreview("");
      setFile(null);
      setShowForm(false);
    } catch (err) {
      alert("Erreur : " + err);
    } finally {
      setUploading(false);
    }
  }

  async function handleDelete(item: GalleryItem) {
    if (!confirm("Supprimer cette photo ?")) return;

    // Supprimer du Storage
    const fileName = item.image_url.split("/").pop();
    if (fileName) {
      await supabase.storage.from("gallery").remove([fileName]);
    }

    // Supprimer de la table
    await remove(item.id);
  }

  if (loading) {
    return (
      <>
        <AdminHeader title="Galerie photos" description="Chargement..." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="aspect-[4/3] bg-beige rounded-xl animate-pulse" />
          ))}
        </div>
      </>
    );
  }

  return (
    <>
      <AdminHeader
        title="Galerie photos"
        description={`${items.length} photo(s)`}
        action={
          <button
            onClick={() => setShowForm(!showForm)}
            className="rounded-xl bg-primary text-white px-5 py-2.5 text-sm font-medium hover:bg-primary-hover transition-colors cursor-pointer"
          >
            + Ajouter une photo
          </button>
        }
      />

      {showForm && (
        <form
          onSubmit={handleAdd}
          className="bg-white rounded-xl p-6 shadow-sm border border-beige-dark/30 mb-6 space-y-4"
        >
          <h3 className="font-bold text-brown">Nouvelle photo</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-brown mb-1">Titre</label>
              <input value={title} onChange={(e) => setTitle(e.target.value)} required
                className="w-full rounded-lg border border-beige-dark px-4 py-2.5 text-brown focus:outline-none focus:ring-2 focus:ring-primary/30" />
            </div>
            <div>
              <label className="block text-sm font-medium text-brown mb-1">Description</label>
              <input value={description} onChange={(e) => setDescription(e.target.value)}
                className="w-full rounded-lg border border-beige-dark px-4 py-2.5 text-brown focus:outline-none focus:ring-2 focus:ring-primary/30" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-brown mb-1">Photo</label>
            <div
              onClick={() => fileRef.current?.click()}
              className="border-2 border-dashed border-beige-dark rounded-xl p-6 text-center cursor-pointer hover:border-primary/50 transition-colors"
            >
              {preview ? (
                <div className="relative aspect-video max-w-sm mx-auto rounded-lg overflow-hidden">
                  <Image src={preview} alt="Prévisualisation" fill className="object-cover" />
                </div>
              ) : (
                <>
                  <span className="text-4xl block mb-2">📷</span>
                  <p className="text-sm text-muted">Clique pour sélectionner une image</p>
                  <p className="text-xs text-brown-light mt-1">JPG, PNG, WebP — max 5 Mo</p>
                </>
              )}
            </div>
            <input ref={fileRef} type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
          </div>

          <div className="flex gap-3">
            <button type="submit" disabled={uploading || !file}
              className="rounded-lg bg-primary text-white px-5 py-2.5 text-sm font-medium hover:bg-primary-hover transition-colors cursor-pointer disabled:opacity-50">
              {uploading ? "Upload en cours..." : "Ajouter"}
            </button>
            <button type="button" onClick={() => { setShowForm(false); setPreview(""); setFile(null); }}
              className="rounded-lg border border-beige-dark px-5 py-2.5 text-sm text-muted hover:bg-beige-dark/50 transition-colors cursor-pointer">
              Annuler
            </button>
          </div>
        </form>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <div key={item.id} className="bg-white rounded-xl shadow-sm border border-beige-dark/30 overflow-hidden">
            <div className="aspect-[4/3] bg-beige-dark relative overflow-hidden">
              {item.image_url ? (
                <Image src={item.image_url} alt={item.alt_text || item.title} fill className="object-cover" />
              ) : (
                <span className="absolute inset-0 flex items-center justify-center text-5xl opacity-50">📷</span>
              )}
            </div>
            <div className="p-4">
              <h3 className="font-medium text-brown text-sm">{item.title}</h3>
              {item.description && <p className="text-xs text-muted mt-1">{item.description}</p>}
              <button onClick={() => handleDelete(item)}
                className="text-xs text-red-500 hover:underline mt-2 cursor-pointer">
                Supprimer
              </button>
            </div>
          </div>
        ))}
        {items.length === 0 && (
          <div className="col-span-full text-center py-12 text-muted">
            Aucune photo dans la galerie. Clique sur &quot;+ Ajouter une photo&quot; pour commencer.
          </div>
        )}
      </div>
    </>
  );
}
