import { describe, it, expect } from "vitest";
import { getServicePricing } from "./pricing";
import type { PricingInfo } from "./pricing";

const mockPricing: Record<string, PricingInfo> = {
  "RDV Doula": { name: "RDV Doula", price: "90€", duration: 90, durationLabel: "1h30" },
  "Massage Rebozo": { name: "Massage Rebozo", price: "110€", duration: 90, durationLabel: "1h30" },
};

describe("getServicePricing", () => {
  it("retourne le tarif du service s'il est dans le pricing", () => {
    const result = getServicePricing(mockPricing, "RDV Doula");
    expect(result.price).toBe("90€");
    expect(result.duration).toBe(90);
  });

  it("utilise le fallback par défaut si le service n'est pas dans le pricing", () => {
    const result = getServicePricing(mockPricing, "Appel Découverte");
    expect(result.price).toBe("Gratuit");
    expect(result.duration).toBe(30);
  });

  it("retourne 'Sur devis' pour un service inconnu", () => {
    const result = getServicePricing(mockPricing, "Service Inexistant");
    expect(result.price).toBe("Sur devis");
    expect(result.name).toBe("Service Inexistant");
  });

  it("retourne la durée correcte pour Massage Rebozo", () => {
    const result = getServicePricing(mockPricing, "Massage Rebozo");
    expect(result.duration).toBe(90);
    expect(result.durationLabel).toBe("1h30");
  });
});
