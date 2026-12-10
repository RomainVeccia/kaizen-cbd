/**
 * MamaTerre — Outil de recherche de lieux d'accouchement
 * © 2026 Joanne Debeaupte EI (joannedoula.fr) — Tous droits réservés.
 * Ce code est protégé par le droit d'auteur. Toute reproduction,
 * modification ou distribution sans autorisation écrite est interdite.
 */

export type StructureType =
  | "hopital_public"
  | "clinique_privee"
  | "plateau_technique"
  | "maison_naissance"
  | "aad";

export type NiveauMaternite = "1" | "2a" | "2b" | "3";

export type Statut = "PUBLIC" | "PRIVE LUCRATIF" | "PRIVE NON LUCRATIF";

export interface LieuNaissance {
  id: string;
  nom: string;
  structureType: StructureType;
  commune: string;
  codePostal: string;
  adresse?: string;
  lat: number | null;
  lon: number | null;
  physiologique: boolean | null;
  salleNature: boolean | null;
  url?: string;
}

export interface Maternite extends LieuNaissance {
  structureType: "hopital_public" | "clinique_privee";
  niveau?: NiveauMaternite;
  statut: Statut;
  litsObstetrique: number | null;
  sallesTravail: number | null;
  accouchementsAn: number | null;
  // Données ATIH (à enrichir)
  tauxCesarienne?: number | null;
  tauxPeridurale?: number | null;
  tauxEpisiotomie?: number | null;
  // Label IHAB
  labelIHAB?: boolean;
}

export interface MaisonNaissance extends LieuNaissance {
  structureType: "maison_naissance";
  materniteLiee?: string;
}

export interface PlateauTechnique extends LieuNaissance {
  structureType: "plateau_technique";
  materniteLiee?: string;
}

export interface SageFemmeAAD extends LieuNaissance {
  structureType: "aad";
  zone?: string;
  telephone?: string;
  email?: string;
}

export type LieuNaissanceResult =
  | Maternite
  | MaisonNaissance
  | PlateauTechnique
  | SageFemmeAAD;

export interface SearchCriteria {
  lat: number;
  lon: number;
  cityLabel: string;
  maxDistanceKm: number;
  structureTypes: StructureType[];
  niveaux: NiveauMaternite[];
}

export interface SearchResult {
  lieu: LieuNaissanceResult;
  distanceKm: number;
}

export interface CityResult {
  label: string;
  context: string;
  lat: number;
  lon: number;
  cityCode: string;
  postcode: string;
}

export const STRUCTURE_TYPE_LABELS: Record<StructureType, string> = {
  hopital_public: "Hôpital public",
  clinique_privee: "Clinique privée",
  plateau_technique: "Plateau technique",
  maison_naissance: "Maison de naissance",
  aad: "Accouchement à domicile",
};

export const NIVEAU_LABELS: Record<NiveauMaternite, string> = {
  "1": "Niveau 1",
  "2a": "Niveau 2A",
  "2b": "Niveau 2B",
  "3": "Niveau 3",
};
