import { describe, it, expect } from "vitest";
import { haversine } from "./geo";

describe("haversine", () => {
  it("retourne 0 pour deux points identiques", () => {
    expect(haversine(48.8566, 2.3522, 48.8566, 2.3522)).toBe(0);
  });

  it("calcule une distance approximative Paris → Lyon (~392 km)", () => {
    const dist = haversine(48.8566, 2.3522, 45.7640, 4.8357);
    expect(dist).toBeGreaterThan(380);
    expect(dist).toBeLessThan(410);
  });

  it("calcule une distance courte Châtillon → Paris (~5 km)", () => {
    // Châtillon (92): 48.8034, 2.2883 | Paris: 48.8566, 2.3522
    const dist = haversine(48.8034, 2.2883, 48.8566, 2.3522);
    expect(dist).toBeGreaterThan(4);
    expect(dist).toBeLessThan(8);
  });

  it("est symétrique (A→B == B→A)", () => {
    const d1 = haversine(48.8566, 2.3522, 43.2965, 5.3813);
    const d2 = haversine(43.2965, 5.3813, 48.8566, 2.3522);
    expect(Math.abs(d1 - d2)).toBeLessThan(0.0001);
  });

  it("calcule Paris → Marseille (~660 km)", () => {
    const dist = haversine(48.8566, 2.3522, 43.2965, 5.3813);
    expect(dist).toBeGreaterThan(640);
    expect(dist).toBeLessThan(680);
  });
});
