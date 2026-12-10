import { type ClassValue, clsx } from "clsx";

// Utilitaire pour combiner des classes Tailwind
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatDistance(km: number): string {
  if (km < 1) return "< 1 km";
  return `${Math.round(km)} km`;
}

export function formatNumber(n: number | null): string {
  if (n === null) return "-";
  return n.toLocaleString("fr-FR");
}
