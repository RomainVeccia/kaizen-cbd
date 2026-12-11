"use client";

import AdminHeader from "@/components/admin/AdminHeader";
import StatCard from "@/components/admin/StatCard";
import { useTable } from "@/hooks/useSupabase";

export default function AdminDashboard() {
  const { data: products } = useTable("products", []);
  const { data: testimonials } = useTable("testimonials", []);
  const { data: blogPosts } = useTable("blog_posts", []);
  const { data: faqItems } = useTable("faq_items", []);

  return (
    <>
      <AdminHeader
        title="Dashboard"
        description="Bienvenue dans l'espace d'administration de nomdetaboutique"
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-10">
        <StatCard label="Produits" value={products.length} icon="🌿" href="/admin/produits" />
        <StatCard label="Avis clients" value={testimonials.length} icon="💬" href="/admin/temoignages" />
        <StatCard label="Articles de blog" value={blogPosts.length} icon="✍️" href="/admin/blog" />
        <StatCard label="FAQ" value={faqItems.length} icon="❓" href="/admin/faq" />
      </div>

      <div>
        <h2 className="text-lg font-bold text-brown mb-4">Actions rapides</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { href: "/admin/produits", icon: "🌿", title: "Ajouter un produit", desc: "Mettre à jour le catalogue" },
            { href: "/admin/temoignages", icon: "💬", title: "Ajouter un avis", desc: "Afficher un nouvel avis client" },
            { href: "/admin/blog", icon: "✍️", title: "Écrire un article", desc: "Publier un article bien-être CBD" },
            { href: "/admin/galerie", icon: "📷", title: "Galerie", desc: "Ajouter des photos de la boutique" },
            { href: "/admin/faq", icon: "❓", title: "Gérer la FAQ", desc: "Questions fréquentes sur le CBD" },
            { href: "/admin/settings", icon: "⚙️", title: "Paramètres", desc: "Horaires, coordonnées, réseaux" },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="bg-white rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow border border-beige-dark/30 group"
            >
              <span className="text-2xl">{item.icon}</span>
              <h3 className="font-medium text-brown mt-3 group-hover:text-primary transition-colors">{item.title}</h3>
              <p className="text-sm text-muted mt-1">{item.desc}</p>
            </a>
          ))}
        </div>
      </div>
    </>
  );
}
