import { describe, it, expect } from "vitest";
import {
  STRUCTURE_TYPE_LABELS,
  NIVEAU_LABELS,
  type StructureType,
  type NiveauMaternite,
} from "./types";

describe("STRUCTURE_TYPE_LABELS", () => {
  const expectedTypes: StructureType[] = [
    "hopital_public",
    "clinique_privee",
    "plateau_technique",
    "maison_naissance",
    "aad",
  ];

  it("has a label for every structure type", () => {
    for (const type of expectedTypes) {
      expect(STRUCTURE_TYPE_LABELS[type]).toBeDefined();
      expect(STRUCTURE_TYPE_LABELS[type].length).toBeGreaterThan(0);
    }
  });

  it("covers exactly 5 structure types", () => {
    expect(Object.keys(STRUCTURE_TYPE_LABELS)).toHaveLength(5);
  });

  it("all labels are non-empty strings", () => {
    for (const label of Object.values(STRUCTURE_TYPE_LABELS)) {
      expect(typeof label).toBe("string");
      expect(label.trim().length).toBeGreaterThan(0);
    }
  });

  it("contains expected French labels", () => {
    expect(STRUCTURE_TYPE_LABELS.hopital_public).toContain("public");
    expect(STRUCTURE_TYPE_LABELS.clinique_privee).toContain("priv");
    expect(STRUCTURE_TYPE_LABELS.aad).toContain("domicile");
  });
});

describe("NIVEAU_LABELS", () => {
  const expectedNiveaux: NiveauMaternite[] = ["1", "2a", "2b", "3"];

  it("has a label for every maternity level", () => {
    for (const niveau of expectedNiveaux) {
      expect(NIVEAU_LABELS[niveau]).toBeDefined();
      expect(NIVEAU_LABELS[niveau].length).toBeGreaterThan(0);
    }
  });

  it("covers exactly 4 levels", () => {
    expect(Object.keys(NIVEAU_LABELS)).toHaveLength(4);
  });

  it("labels contain 'Niveau' prefix", () => {
    for (const label of Object.values(NIVEAU_LABELS)) {
      expect(label).toMatch(/^Niveau/);
    }
  });

  it("labels include the level number/letter", () => {
    expect(NIVEAU_LABELS["1"]).toContain("1");
    expect(NIVEAU_LABELS["2a"]).toMatch(/2[Aa]/);
    expect(NIVEAU_LABELS["2b"]).toMatch(/2[Bb]/);
    expect(NIVEAU_LABELS["3"]).toContain("3");
  });
});
