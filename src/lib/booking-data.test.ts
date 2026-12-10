import { describe, it, expect } from "vitest";
import {
  getTimeSlots,
  getDayName,
  formatDateFr,
  defaultSchedule,
  defaultAppointmentTypes,
  type DaySchedule,
} from "./booking-data";

describe("getTimeSlots", () => {
  const dayStandard: DaySchedule = {
    enabled: true,
    startTime: "09:00",
    endTime: "18:00",
    breakStart: "12:00",
    breakEnd: "13:00",
  };

  it("retourne une liste vide si le jour est désactivé", () => {
    const disabled: DaySchedule = {
      enabled: false,
      startTime: "09:00",
      endTime: "18:00",
      breakStart: "",
      breakEnd: "",
    };
    expect(getTimeSlots(disabled, 60)).toEqual([]);
  });

  it("génère des créneaux de 30 min pour une durée de 30 min", () => {
    const slots = getTimeSlots(dayStandard, 30);
    expect(slots).toContain("09:00");
    expect(slots).toContain("09:30");
    expect(slots).toContain("10:00");
  });

  it("exclut les créneaux qui chevauchent la pause déjeuner", () => {
    const slots = getTimeSlots(dayStandard, 90);
    // Un créneau à 11:00 (durée 90 min → finit à 12:30) chevauche la pause 12:00–13:00
    expect(slots).not.toContain("11:00");
    // 10:30 → finit à 12:00, pas de chevauchement
    expect(slots).toContain("10:30");
  });

  it("ne génère pas de créneau dépassant la fin de journée", () => {
    const slots = getTimeSlots(dayStandard, 90);
    // Dernier créneau possible : 16:30 (finit à 18:00)
    expect(slots).toContain("16:30");
    // 17:00 → finit à 18:30, dépasse la fin
    expect(slots).not.toContain("17:00");
  });

  it("fonctionne sans pause (samedi matin)", () => {
    const samedi: DaySchedule = {
      enabled: true,
      startTime: "09:00",
      endTime: "13:00",
      breakStart: "",
      breakEnd: "",
    };
    const slots = getTimeSlots(samedi, 30);
    expect(slots).toContain("09:00");
    expect(slots).toContain("12:30");
    expect(slots).not.toContain("13:00");
  });
});

describe("getDayName", () => {
  it("retourne 'lundi' pour un lundi", () => {
    // 2026-04-06 est un lundi
    expect(getDayName(new Date("2026-04-06"))).toBe("lundi");
  });

  it("retourne 'dimanche' pour un dimanche", () => {
    // 2026-04-05 est un dimanche
    expect(getDayName(new Date("2026-04-05"))).toBe("dimanche");
  });

  it("retourne 'samedi' pour un samedi", () => {
    // 2026-04-04 est un samedi
    expect(getDayName(new Date("2026-04-04"))).toBe("samedi");
  });
});

describe("formatDateFr", () => {
  it("retourne une chaîne non vide", () => {
    const result = formatDateFr(new Date("2026-04-06"));
    expect(result).toBeTruthy();
    expect(typeof result).toBe("string");
  });
});

describe("defaultSchedule", () => {
  it("a 7 jours", () => {
    expect(Object.keys(defaultSchedule)).toHaveLength(7);
  });

  it("lundi à vendredi sont activés", () => {
    ["lundi", "mardi", "mercredi", "jeudi", "vendredi"].forEach((day) => {
      expect(defaultSchedule[day].enabled).toBe(true);
    });
  });

  it("dimanche est désactivé", () => {
    expect(defaultSchedule.dimanche.enabled).toBe(false);
  });
});

describe("defaultAppointmentTypes", () => {
  it("contient 5 types de RDV", () => {
    expect(defaultAppointmentTypes).toHaveLength(5);
  });

  it("tous les types ont name, duration, price et color", () => {
    for (const type of defaultAppointmentTypes) {
      expect(type.name).toBeTruthy();
      expect(type.duration).toBeGreaterThan(0);
      expect(type.price).toBeTruthy();
      expect(type.color).toMatch(/^#[0-9a-fA-F]{6}$/);
    }
  });

  it("l'appel découverte est gratuit et dure 30 min", () => {
    const appel = defaultAppointmentTypes.find((t) => t.name === "Appel Découverte");
    expect(appel).toBeDefined();
    expect(appel!.price).toBe("Gratuit");
    expect(appel!.duration).toBe(30);
  });
});
