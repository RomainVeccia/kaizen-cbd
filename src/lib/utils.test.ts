import { describe, it, expect } from "vitest";
import { cn, formatDistance, formatNumber } from "./utils";

describe("cn", () => {
  it("combine des classes simples", () => {
    expect(cn("foo", "bar")).toBe("foo bar");
  });

  it("ignore les valeurs falsy", () => {
    expect(cn("foo", false, undefined, null, "bar")).toBe("foo bar");
  });

  it("gère les objets conditionnels", () => {
    expect(cn({ active: true, hidden: false })).toBe("active");
  });

  it("retourne une chaîne vide sans arguments", () => {
    expect(cn()).toBe("");
  });
});

describe("formatDistance", () => {
  it("affiche < 1 km pour les distances inférieures à 1 km", () => {
    expect(formatDistance(0.5)).toBe("< 1 km");
    expect(formatDistance(0)).toBe("< 1 km");
    expect(formatDistance(0.99)).toBe("< 1 km");
  });

  it("arrondit et affiche en km pour 1 km et plus", () => {
    expect(formatDistance(1)).toBe("1 km");
    expect(formatDistance(5.4)).toBe("5 km");
    expect(formatDistance(5.6)).toBe("6 km");
    expect(formatDistance(42.3)).toBe("42 km");
  });
});

describe("formatNumber", () => {
  it("retourne '-' pour null", () => {
    expect(formatNumber(null)).toBe("-");
  });

  it("formate les nombres avec séparateurs français", () => {
    expect(formatNumber(0)).toBe("0");
    expect(formatNumber(1000)).toMatch(/1[^\d]000/); // séparateur locale fr
    expect(formatNumber(42)).toBe("42");
  });
});
