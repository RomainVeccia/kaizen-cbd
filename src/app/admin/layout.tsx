"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import AdminSidebar from "@/components/admin/AdminSidebar";
import { getUser } from "@/lib/auth";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [checking, setChecking] = useState(true);
  const isLoginPage = pathname === "/admin/login";

  useEffect(() => {
    if (isLoginPage) { setChecking(false); return; }
    getUser().then((user) => {
      if (!user) router.replace("/admin/login");
      else setChecking(false);
    });
  }, [isLoginPage, router]);

  if (isLoginPage) return <>{children}</>;

  if (checking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-beige">
        <p className="text-muted">Chargement…</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-beige">
      <AdminSidebar />
      <div className="flex-1 overflow-auto">
        <div className="p-6 md:p-10 max-w-6xl">{children}</div>
      </div>
    </div>
  );
}
