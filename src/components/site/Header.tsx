"use client";

import Link from "next/link";
import { useState } from "react";

const NAV_LINKS = [
  { href: "/#produits", label: "Nos produits" },
  { href: "/#philosophie", label: "Notre philosophie" },
  { href: "/#avis", label: "Avis" },
  { href: "/#contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-beige/95 backdrop-blur-sm border-b border-vert-pale">
      <div className="container-site px-5 md:px-12 h-16 flex items-center justify-between">
        <Link href="/" className="font-heading text-xl font-semibold text-noir tracking-wide">
          nomdetaboutique <span className="text-primary">CBD</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm text-gris hover:text-primary transition-colors"
            >
              {l.label}
            </Link>
          ))}
          <a
            href="tel:0783969911"
            className="btn-primary text-xs py-2 px-5"
          >
            07 83 96 99 11
          </a>
        </nav>

        {/* Mobile burger */}
        <button
          className="md:hidden p-2 text-noir"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          <span className="block w-6 h-0.5 bg-current mb-1.5" />
          <span className="block w-6 h-0.5 bg-current mb-1.5" />
          <span className="block w-6 h-0.5 bg-current" />
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav className="md:hidden bg-beige border-t border-vert-pale px-5 py-4 flex flex-col gap-4">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-base text-gris hover:text-primary transition-colors"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </Link>
          ))}
          <a href="tel:0783969911" className="btn-primary text-center text-sm mt-2">
            07 83 96 99 11
          </a>
        </nav>
      )}
    </header>
  );
}
