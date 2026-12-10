import { describe, it, expect, vi, beforeEach } from "vitest";
import { search } from "./search";
import type { SearchCriteria, LieuNaissanceResult, Maternite } from "./types";

// Mock des fichiers JSON de données
vi.mock("./data/maternites.json", () => ({
  default: [
    {
      id: "mat1",
      nom: "Maternité de Paris",
      structureType: "hopital_public",
      commune: "Paris",
      codePostal: "75015",
      lat: 48.8566,
      lon: 2.3522,
      physiologique: true,
      salleNature: false,
      statut: "PUBLIC",
      niveau: "3",
      litsObstetrique: 20,
      sallesTravail: 5,
      accouchementsAn: 2000,
    },
    {
      id: "mat2",
      nom: "Clinique lointaine",
      structureType: "clinique_privee",
      commune: "Lyon",
      codePostal: "69000",
      lat: 45.764,
      lon: 4.8357,
      physiologique: false,
      salleNature: false,
      statut: "PRIVE LUCRATIF",
      niveau: "2a",
      litsObstetrique: 10,
      sallesTravail: 3,
      accouchementsAn: 500,
    },
    {
      id: "mat3",
      nom: "Maternité fermée (0 accouchements)",
      structureType: "hopital_public",
      commune: "Banlieue",
      codePostal: "92000",
      lat: 48.82,
      lon: 2.29,
      physiologique: false,
      salleNature: false,
      statut: "PUBLIC",
      niveau: "1",
      litsObstetrique: 5,
      sallesTravail: 2,
      accouchementsAn: 0,
    },
  ] as LieuNaissanceResult[],
}));

vi.mock("./data/maisons-naissance.json", () => ({
  default: [
    {
      id: "mn1",
      nom: "Maison de naissance proche",
      structureType: "maison_naissance",
      commune: "Châtillon",
      codePostal: "92320",
      lat: 48.803,
      lon: 2.288,
      physiologique: true,
      salleNature: true,
    },
  ] as LieuNaissanceResult[],
}));

vi.mock("./data/plateaux-techniques.json", () => ({ default: [] }));
vi.mock("./data/sages-femmes-aad.json", () => ({ default: [] }));

const criteriaChâtillon: SearchCriteria = {
  lat: 48.8034,
  lon: 2.2883,
  cityLabel: "Châtillon",
  maxDistanceKm: 30,
  structureTypes: [],
  niveaux: [],
};

describe("search", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("retourne une Map groupée par type de structure", () => {
    const results = search(criteriaChâtillon);
    expect(results).toBeInstanceOf(Map);
  });

  it("exclut les lieux trop loin (Lyon > 30 km)", () => {
    const results = search(criteriaChâtillon);
    const all = [...results.values()].flat();
    const hasLyon = all.some((r) => r.lieu.id === "mat2");
    expect(hasLyon).toBe(false);
  });

  it("inclut les lieux dans le rayon", () => {
    const results = search(criteriaChâtillon);
    const all = [...results.values()].flat();
    const hasMatParis = all.some((r) => r.lieu.id === "mat1");
    expect(hasMatParis).toBe(true);
  });

  it("exclut les maternités avec 0 accouchements", () => {
    const results = search(criteriaChâtillon);
    const all = [...results.values()].flat();
    const hasFermee = all.some((r) => r.lieu.id === "mat3");
    expect(hasFermee).toBe(false);
  });

  it("filtre par type de structure si spécifié", () => {
    const criteria: SearchCriteria = {
      ...criteriaChâtillon,
      structureTypes: ["maison_naissance"],
    };
    const results = search(criteria);
    const all = [...results.values()].flat();
    expect(all.every((r) => r.lieu.structureType === "maison_naissance")).toBe(true);
    expect(all.some((r) => r.lieu.id === "mn1")).toBe(true);
  });

  it("filtre par niveau de maternité", () => {
    const criteria: SearchCriteria = {
      ...criteriaChâtillon,
      niveaux: ["3"],
    };
    const results = search(criteria);
    const maternites = results.get("hopital_public") || [];
    const mat = maternites.find((r) => r.lieu.id === "mat1");
    expect(mat).toBeDefined();
  });

  it("trie les résultats par distance croissante", () => {
    const results = search(criteriaChâtillon);
    for (const [, group] of results) {
      for (let i = 1; i < group.length; i++) {
        expect(group[i].distanceKm).toBeGreaterThanOrEqual(group[i - 1].distanceKm);
      }
    }
  });

  it("retourne une distanceKm valide pour chaque résultat", () => {
    const results = search(criteriaChâtillon);
    for (const [, group] of results) {
      for (const r of group) {
        expect(r.distanceKm).toBeGreaterThanOrEqual(0);
        expect(r.distanceKm).toBeLessThanOrEqual(criteriaChâtillon.maxDistanceKm);
      }
    }
  });
});
