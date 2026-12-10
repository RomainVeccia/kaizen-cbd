"use client";

import { useState } from "react";
import AdminHeader from "@/components/admin/AdminHeader";
import { useTable } from "@/hooks/useSupabase";
import { demoBlogPosts } from "@/lib/demo-data";

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  cover_image_url: string | null;
  author: string;
  category: string | null;
  read_time: string | null;
  meta_description: string | null;
  is_published: boolean;
  published_at: string | null;
}

export default function AdminBlogPage() {
  const { data: posts, loading, create, update, remove } = useTable<BlogPost>(
    "blog_posts",
    demoBlogPosts as BlogPost[],
    { orderBy: "created_at", orderAsc: false }
  );
  const [editing, setEditing] = useState<BlogPost | null>(null);
  const [showForm, setShowForm] = useState(false);

  async function handleSave(p: Partial<BlogPost>) {
    if (editing) {
      await update(editing.id, p);
    } else {
      await create(p);
    }
    setEditing(null);
    setShowForm(false);
  }

  async function handleDelete(id: string) {
    if (confirm("Supprimer cet article ?")) {
      await remove(id);
    }
  }

  if (loading) {
    return (
      <>
        <AdminHeader title="Blog" description="Chargement..." />
        <div className="animate-pulse space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-20 bg-beige rounded-xl" />
          ))}
        </div>
      </>
    );
  }

  return (
    <>
      <AdminHeader
        title="Blog"
        description={`${posts.length} article(s)`}
        action={
          <button
            onClick={() => { setEditing(null); setShowForm(true); }}
            className="rounded-xl bg-primary text-white px-5 py-2.5 text-sm font-medium hover:bg-primary-hover transition-colors cursor-pointer"
          >
            + Nouvel article
          </button>
        }
      />

      {showForm && (
        <BlogForm
          post={editing}
          onSave={handleSave}
          onCancel={() => { setShowForm(false); setEditing(null); }}
        />
      )}

      <div className="space-y-3">
        {posts.map((p) => (
          <div
            key={p.id}
            className="bg-white rounded-xl p-5 shadow-sm border border-beige-dark/30 flex items-center gap-4"
          >
            <div className="h-12 w-12 rounded-lg bg-beige flex items-center justify-center text-2xl shrink-0">
              ✍️
            </div>
            <div className="flex-1">
              <h3 className="font-medium text-brown">{p.title}</h3>
              <p className="text-sm text-muted">
                {p.author} · {p.published_at || "Brouillon"}
              </p>
            </div>
            <span
              className={`text-xs px-3 py-1 rounded-full ${
                p.is_published
                  ? "bg-sage-light/20 text-sage"
                  : "bg-gold/20 text-gold"
              }`}
            >
              {p.is_published ? "Publié" : "Brouillon"}
            </span>
            <div className="flex gap-2 shrink-0">
              <button
                onClick={() => { setEditing(p); setShowForm(true); }}
                className="text-sm text-primary hover:underline cursor-pointer"
              >
                Modifier
              </button>
              <button
                onClick={() => handleDelete(p.id)}
                className="text-sm text-red-500 hover:underline cursor-pointer"
              >
                Supprimer
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function BlogForm({
  post,
  onSave,
  onCancel,
}: {
  post: BlogPost | null;
  onSave: (p: Partial<BlogPost>) => void;
  onCancel: () => void;
}) {
  const [title, setTitle] = useState(post?.title || "");
  const [excerpt, setExcerpt] = useState(post?.excerpt || "");
  const [content, setContent] = useState(post?.content || "");
  const [category, setCategory] = useState(post?.category || "");
  const [isPublished, setIsPublished] = useState(post?.is_published ?? false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSave({
      title,
      slug: title.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, ""),
      excerpt,
      content,
      category,
      author: "Joanne",
      is_published: isPublished,
      published_at: isPublished ? new Date().toISOString().split("T")[0] : null,
    });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl p-6 shadow-sm border border-beige-dark/30 mb-6 space-y-4"
    >
      <h3 className="font-bold text-brown">
        {post ? "Modifier l'article" : "Nouvel article"}
      </h3>

      <div>
        <label className="block text-sm font-medium text-brown mb-1">Titre</label>
        <input value={title} onChange={(e) => setTitle(e.target.value)} required
          className="w-full rounded-lg border border-beige-dark px-4 py-2.5 text-brown focus:outline-none focus:ring-2 focus:ring-primary/30"
          placeholder="Qu'est-ce qu'une doula ?" />
      </div>

      <div>
        <label className="block text-sm font-medium text-brown mb-1">Catégorie</label>
        <input value={category} onChange={(e) => setCategory(e.target.value)}
          className="w-full rounded-lg border border-beige-dark px-4 py-2.5 text-brown focus:outline-none focus:ring-2 focus:ring-primary/30"
          placeholder="Découverte, Bien-être, Grossesse..." />
      </div>

      <div>
        <label className="block text-sm font-medium text-brown mb-1">Extrait</label>
        <input value={excerpt} onChange={(e) => setExcerpt(e.target.value)}
          className="w-full rounded-lg border border-beige-dark px-4 py-2.5 text-brown focus:outline-none focus:ring-2 focus:ring-primary/30"
          placeholder="Un court résumé de l'article..." />
      </div>

      <div>
        <label className="block text-sm font-medium text-brown mb-1">Contenu</label>
        <textarea value={content} onChange={(e) => setContent(e.target.value)} required rows={10}
          className="w-full rounded-lg border border-beige-dark px-4 py-2.5 text-brown focus:outline-none focus:ring-2 focus:ring-primary/30 font-mono text-sm"
          placeholder="Le contenu de l'article (Markdown supporté)..." />
      </div>

      <div className="flex items-center gap-2">
        <input type="checkbox" id="blog-published" checked={isPublished}
          onChange={(e) => setIsPublished(e.target.checked)} className="rounded accent-primary" />
        <label htmlFor="blog-published" className="text-sm text-brown">Publier maintenant</label>
      </div>

      <div className="flex gap-3">
        <button type="submit"
          className="rounded-lg bg-primary text-white px-5 py-2.5 text-sm font-medium hover:bg-primary-hover transition-colors cursor-pointer">
          {post ? "Enregistrer" : "Créer"}
        </button>
        <button type="button" onClick={onCancel}
          className="rounded-lg border border-beige-dark px-5 py-2.5 text-sm text-muted hover:bg-beige-dark/50 transition-colors cursor-pointer">
          Annuler
        </button>
      </div>
    </form>
  );
}
