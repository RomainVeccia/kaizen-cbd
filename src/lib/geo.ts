/**
 * MamaTerre — Outil de recherche de lieux d'accouchement
 * © 2026 Joanne Debeaupte EI (joannedoula.fr) — Tous droits réservés.
 * Ce code est protégé par le droit d'auteur. Toute reproduction,
 * modification ou distribution sans autorisation écrite est interdite.
 */

import type { CityResult } from "./types";

function toRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

export function haversine(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export interface AddressResult {
  label: string;
  lat: number;
  lon: number;
  type: string; // "housenumber", "street", "locality"
}

export async function searchAddress(
  query: string,
  citycode?: string
): Promise<AddressResult[]> {
  if (query.trim().length < 3) return [];
  let url = `https://api-adresse.data.gouv.fr/search/?q=${encodeURIComponent(query)}&limit=5&type=housenumber`;
  if (citycode) {
    url += `&citycode=${citycode}`;
  }
  try {
    const res = await fetch(url);
    if (!res.ok) return [];
    const data = await res.json();
    return data.features.map((f: Record<string, unknown>) => {
      const props = f.properties as Record<string, string>;
      const geometry = f.geometry as { coordinates: number[] };
      return {
        label: props.label,
        lat: geometry.coordinates[1],
        lon: geometry.coordinates[0],
        type: props.type,
      };
    });
  } catch {
    return [];
  }
}

export async function geocodeAddress(
  address: string
): Promise<{ lat: number; lon: number } | null> {
  const results = await searchAddress(address);
  if (results.length > 0) {
    return { lat: results[0].lat, lon: results[0].lon };
  }
  return null;
}

export async function searchCity(query: string): Promise<CityResult[]> {
  if (query.length < 2) return [];
  const url = `https://data.geopf.fr/geocodage/search?q=${encodeURIComponent(query)}&type=municipality&limit=5`;
  const res = await fetch(url);
  if (!res.ok) return [];
  const data = await res.json();
  return data.features.map((f: Record<string, unknown>) => {
    const props = f.properties as Record<string, string>;
    const geometry = f.geometry as { coordinates: number[] };
    return {
      label: props.label,
      context: props.context,
      lat: geometry.coordinates[1],
      lon: geometry.coordinates[0],
      cityCode: props.citycode,
      postcode: props.postcode,
    };
  });
}
