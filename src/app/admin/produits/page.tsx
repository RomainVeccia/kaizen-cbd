"use client";

import { useState } from "react";
import AdminHeader from "@/components/admin/AdminHeader";
import { useTable } from "@/hooks/useSupabase";

interface Product {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  category: string;
  price: number | null;
  unit: string;
  image_url: string | null;
  tags: string | null;
  is_published: boolean;
  sort_order: number;
}

const CATEGORIES = ["Huiles CBD", "Fleurs CBD", "Cosmétiques CBD", "Infusions", "Comestibles", "Accessoires"];

const DEMO_PRODUCTS: Product[] = [
  { id: "1", name: "Huile CBD 10%", slug: "huile-cbd-10", description: "Huile à spectre complet, 10ml", category: "Huiles CBD", price: 29.90, unit: "flacon", image_url: null, tags: "spectre complet,bio", is_published: true, sort_order: 0 },
  { id: "2", name: "Fleur CBD Amnesia", slug: "fleur-amnesia", description: "Indoor, terpènes préservés", category: "Fleurs CBD", price: null, unit: "g", image_url: null, tags: "indoor,aromatique", is_published: true, sort_order: 1 },
  { id: "3", name: "Baume CBD 300mg", slug: "baume-cbd-300", description: "Soin ciblé muscles et articulations", category: "Cosmétiques CBD", price: 24.90, unit: "tube", image_url: null, tags: "vegan,sans parabène", is_published: true, sort_order: 2 },
];

export default function AdminProduitsPage() {
  const { data: products, loading, create, update, remove } = useTable<Product>(
    "products",
    DEMO_PRODUCTS,
    { orderBy: "sort_order", orderAsc: true }
  );
  const [editing, setEditing] = useState<Product | null>(null);
  const [showForm, setShowForm] = useState(false);

  async function handleSave(p: Partial<Product>) {
    if (editing) await update(editing.id, p);
    else await create(p);
    setEditing(null);
    setShowForm(false);
  }

  async function handleDelete(id: string) {
    if (confirm("Supprimer ce produit ?")) await remove(id);
  }

  async function togglePublished(p: Product) {
    await update(p.id, { is_published: !p.is_published });
  }

  if (loading) {
    return (
      <>
        <AdminHeader title="Produits" description="Chargement…" />
        <div className="animate-pulse space-y-3">{[1,2,3].map(i => <div key={i} className="h-20 bg-beige rounded-xl" />)}</div>
      </>
    );
  }

  return (
    <>
      <AdminHeader
        title="Produits"
        description={`${products.length} produit(s) dans le catalogue`}
        action={
          <button
            onClick={() => { setEditing(null); setShowForm(true); }}
            className="rounded-xl bg-primary text-white px-5 py-2.5 text-sm font-medium hover:bg-primary-hover transition-colors cursor-pointer"
          >
            + Ajouter un produit
          </button>
        }
      />

      {showForm && (
        <ProductForm
          product={editing}
          onSave={handleSave}
          onCancel={() => { setShowForm(false); setEditing(null); }}
        />
      )}

      <div className="space-y-3">
        {products.map((p) => (
          <div key={p.id} className="bg-white rounded-xl p-5 shadow-sm border border-beige-dark/30 flex items-center gap-4">
            <div className="h-12 w-12 rounded-lg bg-vert-pale flex items-center justify-center text-2xl shrink-0">🌿</div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-medium text-brown">{p.name}</h3>
                <span className="text-xs bg-beige text-gris px-2 py-0.5 rounded-full">{p.category}</span>
                {p.price && <span className="text-xs font-medium text-primary">{p.price}€ / {p.unit}</span>}
              </div>
              {p.description && <p className="text-sm text-muted mt-0.5 truncate">{p.description}</p>}
              {p.tags && (
                <div className="flex gap-1 mt-1 flex-wrap">
                  {p.tags.split(",").map(t => (
                    <span key={t} className="text-xs bg-vert-pale text-vert-dark px-2 py-0.5 rounded-full">{t.trim()}</span>
                  ))}
                </div>
              )}
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <button
                onClick={() => togglePublished(p)}
                className={`text-xs px-2.5 py-1 rounded-full border font-medium transition-colors cursor-pointer ${
                  p.is_published ? "bg-primary/10 border-primary text-primary" : "bg-beige border-beige-dark text-muted"
                }`}
              >
                {p.is_published ? "Publié" : "Masqué"}
              </button>
              <button onClick={() => { setEditing(p); setShowForm(true); }} className="text-sm text-primary hover:underline cursor-pointer">Modifier</button>
              <button onClick={() => handleDelete(p.id)} className="text-sm text-red-500 hover:underline cursor-pointer">Supprimer</button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function ProductForm({
  product, onSave, onCancel,
}: {
  product: Product | null;
  onSave: (p: Partial<Product>) => void;
  onCancel: () => void;
}) {
  const [name, setName] = useState(product?.name || "");
  const [description, setDescription] = useState(product?.description || "");
  const [category, setCategory] = useState(product?.category || CATEGORIES[0]);
  const [price, setPrice] = useState(product?.price?.toString() || "");
  const [unit, setUnit] = useState(product?.unit || "unité");
  const [tags, setTags] = useState(product?.tags || "");
  const [imageUrl, setImageUrl] = useState(product?.image_url || "");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const slug = name.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-");
    onSave({
      name, description: description || null, category,
      price: price ? parseFloat(price) : null, unit,
      tags: tags || null, image_url: imageUrl || null,
      slug, is_published: true, sort_order: product?.sort_order || 0,
    });
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl p-6 shadow-sm border border-beige-dark/30 mb-6 space-y-4">
      <h3 className="font-bold text-brown">{product ? "Modifier le produit" : "Nouveau produit"}</h3>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-medium text-brown mb-1">Nom *</label>
          <input value={name} onChange={e => setName(e.target.value)} required placeholder="Huile CBD 10%"
            className="w-full rounded-lg border border-beige-dark px-4 py-2.5 text-brown focus:outline-none focus:ring-2 focus:ring-primary/30" />
        </div>
        <div>
          <label className="block text-sm font-medium text-brown mb-1">Catégorie</label>
          <select value={category} onChange={e => setCategory(e.target.value)}
            className="w-full rounded-lg border border-beige-dark px-4 py-2.5 text-brown focus:outline-none focus:ring-2 focus:ring-primary/30">
            {CATEGORIES.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-brown mb-1">Prix (€)</label>
          <input value={price} onChange={e => setPrice(e.target.value)} type="number" step="0.01" placeholder="29.90"
            className="w-full rounded-lg border border-beige-dark px-4 py-2.5 text-brown focus:outline-none focus:ring-2 focus:ring-primary/30" />
        </div>
        <div>
          <label className="block text-sm font-medium text-brown mb-1">Unité</label>
          <input value={unit} onChange={e => setUnit(e.target.value)} placeholder="flacon, g, unité…"
            className="w-full rounded-lg border border-beige-dark px-4 py-2.5 text-brown focus:outline-none focus:ring-2 focus:ring-primary/30" />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-brown mb-1">Description</label>
        <textarea value={description} onChange={e => setDescription(e.target.value)} rows={2} placeholder="Courte description du produit…"
          className="w-full rounded-lg border border-beige-dark px-4 py-2.5 text-brown focus:outline-none focus:ring-2 focus:ring-primary/30" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-medium text-brown mb-1">Tags (séparés par des virgules)</label>
          <input value={tags} onChange={e => setTags(e.target.value)} placeholder="bio, spectre complet, vegan…"
            className="w-full rounded-lg border border-beige-dark px-4 py-2.5 text-brown focus:outline-none focus:ring-2 focus:ring-primary/30" />
        </div>
        <div>
          <label className="block text-sm font-medium text-brown mb-1">URL image</label>
          <input value={imageUrl} onChange={e => setImageUrl(e.target.value)} placeholder="https://…"
            className="w-full rounded-lg border border-beige-dark px-4 py-2.5 text-brown focus:outline-none focus:ring-2 focus:ring-primary/30" />
        </div>
      </div>

      <div className="flex gap-3">
        <button type="submit" className="rounded-lg bg-primary text-white px-5 py-2.5 text-sm font-medium hover:bg-primary-hover transition-colors cursor-pointer">
          {product ? "Enregistrer" : "Créer"}
        </button>
        <button type="button" onClick={onCancel} className="rounded-lg border border-beige-dark px-5 py-2.5 text-sm text-muted hover:bg-beige-dark/50 transition-colors cursor-pointer">
          Annuler
        </button>
      </div>
    </form>
  );
}
