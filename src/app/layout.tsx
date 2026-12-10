import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kaizen-cbd.fr"),
  title: {
    default: "Kaizen Compagnie CBD — Boutique CBD à Châtillon (92)",
    template: "%s | Kaizen Compagnie CBD",
  },
  description:
    "Kaizen Compagnie CBD, votre boutique de CBD à Châtillon (92320). Huiles, fleurs, cosmétiques CBD. Conseil personnalisé, produits de qualité. Ouvert du mardi au dimanche.",
  keywords: [
    "CBD Châtillon",
    "boutique CBD 92",
    "CBD Hauts-de-Seine",
    "huile CBD",
    "fleurs CBD",
    "cosmétiques CBD",
    "CBD légal France",
    "Kaizen CBD",
  ],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "https://kaizen-cbd.fr",
    siteName: "Kaizen Compagnie CBD",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={`${inter.variable} ${cormorant.variable}`}>
      <body className="min-h-screen flex flex-col bg-background text-foreground font-body antialiased">
        {children}
      </body>
    </html>
  );
}
