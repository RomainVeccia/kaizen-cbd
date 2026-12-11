"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const menuItems = [
  { href: "/admin", label: "Dashboard", icon: "📊" },
  { href: "/admin/produits", label: "Produits", icon: "🌿" },
  { href: "/admin/blog", label: "Blog", icon: "✍️" },
  { href: "/admin/temoignages", label: "Avis clients", icon: "💬" },
  { href: "/admin/faq", label: "FAQ", icon: "❓" },
  { href: "/admin/galerie", label: "Galerie", icon: "📷" },
  { href: "/admin/analytics", label: "Analytiques", icon: "📈" },
  { href: "/admin/settings", label: "Paramètres", icon: "⚙️" },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-brown min-h-screen flex flex-col shrink-0">
      <div className="p-6 border-b border-white/10">
        <Link href="/admin">
          <h2 className="font-heading text-xl text-white">nomdetaboutique <span className="text-vert-light">CBD</span></h2>
          <p className="text-xs text-white/50 mt-1">Administration</p>
        </Link>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {menuItems.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== "/admin" && pathname.startsWith(item.href));

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all ${
                isActive
                  ? "bg-primary text-white font-medium"
                  : "text-white/60 hover:bg-white/10 hover:text-white"
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/10">
        <Link
          href="/"
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-white/60 hover:bg-white/10 hover:text-white transition-all"
        >
          <span className="text-lg">🌐</span>
          Voir le site
        </Link>
        <Link
          href="/admin/login"
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-white/60 hover:bg-white/10 hover:text-white transition-all"
        >
          <span className="text-lg">🚪</span>
          Déconnexion
        </Link>
      </div>
    </aside>
  );
}
