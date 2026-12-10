/**
 * MamaTerre — Outil de recherche de lieux d'accouchement
 * © 2026 Joanne Debeaupte EI (joannedoula.fr) — Tous droits réservés.
 * Ce code est protégé par le droit d'auteur. Toute reproduction,
 * modification ou distribution sans autorisation écrite est interdite.
 */

import { haversine } from "./geo";
import type {
  LieuNaissanceResult,
  Maternite,
  SearchCriteria,
  SearchResult,
  StructureType,
} from "./types";
import maternites from "./data/maternites.json";
import maisonsNaissance from "./data/maisons-naissance.json";
import plateauxTechniques from "./data/plateaux-techniques.json";
import sagesFemmes from "./data/sages-femmes-aad.json";

function loadAllLieux(): LieuNaissanceResult[] {
  return [
    ...(maternites as unknown as LieuNaissanceResult[]),
    ...(maisonsNaissance as unknown as LieuNaissanceResult[]),
    ...(plateauxTechniques as unknown as LieuNaissanceResult[]),
    ...(sagesFemmes as unknown as LieuNaissanceResult[]),
  ];
}

export function search(
  criteria: SearchCriteria
): Map<StructureType, SearchResult[]> {
  const all = loadAllLieux();

  let results: SearchResult[] = all
    .filter((l) => l.lat !== null && l.lon !== null)
    // Exclure les maternités sans activité (0 accouchements = probablement fermée)
    .filter((l) => {
      if (l.structureType === "hopital_public" || l.structureType === "clinique_privee") {
        const m = l as unknown as Maternite;
        return m.accouchementsAn === null || m.accouchementsAn > 0;
      }
      return true;
    })
    .map((l) => ({
      lieu: l,
      distanceKm: haversine(criteria.lat, criteria.lon, l.lat!, l.lon!),
    }))
    .filter((r) => r.distanceKm <= criteria.maxDistanceKm);

  if (criteria.structureTypes.length > 0) {
    results = results.filter((r) =>
      criteria.structureTypes.includes(r.lieu.structureType)
    );
  }

  // Filtre par niveau de maternité (ne s'applique qu'aux hôpitaux/cliniques)
  if (criteria.niveaux.length > 0) {
    results = results.filter((r) => {
      if (
        r.lieu.structureType === "hopital_public" ||
        r.lieu.structureType === "clinique_privee"
      ) {
        const niveau = (r.lieu as Maternite).niveau;
        return niveau ? criteria.niveaux.includes(niveau) : true;
      }
      // Les maisons de naissance, plateaux techniques, AAD ne sont pas filtrés par niveau
      return true;
    });
  }

  const grouped = new Map<StructureType, SearchResult[]>();
  for (const r of results) {
    const type = r.lieu.structureType;
    if (!grouped.has(type)) grouped.set(type, []);
    grouped.get(type)!.push(r);
  }
  for (const [, group] of grouped) {
    group.sort((a, b) => a.distanceKm - b.distanceKm);
  }
  return grouped;
}
