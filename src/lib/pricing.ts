import { createClient } from "@supabase/supabase-js";

export interface PricingInfo {
  name: string;
  price: string;
  duration: number;
  durationLabel: string;
}

// Tarifs par défaut (fallback si Supabase est indisponible)
const defaults: Record<string, PricingInfo> = {
  "RDV Doula": { name: "RDV Doula", price: "90€", duration: 90, durationLabel: "1h30" },
  "Massage Rebozo": { name: "Massage Rebozo", price: "110€", duration: 90, durationLabel: "1h30" },
  "Récit de naissance": { name: "Récit de naissance", price: "À partir de 250€", duration: 120, durationLabel: "Variable" },
  "Cuisine postnatale": { name: "Cuisine postnatale", price: "Sur devis", duration: 180, durationLabel: "3h" },
  "Appel Découverte": { name: "Appel Découverte", price: "Gratuit", duration: 30, durationLabel: "30 min" },
};

function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (m === 0) return `${h}h`;
  return `${h}h${m.toString().padStart(2, "0")}`;
}

let cache: Record<string, PricingInfo> | null = null;
let cacheTime = 0;

export async function getPricing(): Promise<Record<string, PricingInfo>> {
  // Cache de 5 minutes
  if (cache && Date.now() - cacheTime < 5 * 60 * 1000) return cache;

  try {
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL || "https://placeholder.supabase.co",
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );
    const { data, error } = await supabase
      .from("appointment_types")
      .select("name, price, duration, enabled")
      .eq("enabled", true);

    if (error || !data || data.length === 0) return defaults;

    const result: Record<string, PricingInfo> = {};
    for (const item of data) {
      result[item.name] = {
        name: item.name,
        price: item.price || "Sur devis",
        duration: item.duration,
        durationLabel: formatDuration(item.duration),
      };
    }

    cache = result;
    cacheTime = Date.now();
    return result;
  } catch {
    return defaults;
  }
}

export function getServicePricing(
  pricing: Record<string, PricingInfo>,
  serviceName: string
): PricingInfo {
  return pricing[serviceName] || defaults[serviceName] || {
    name: serviceName,
    price: "Sur devis",
    duration: 60,
    durationLabel: "1h",
  };
}
