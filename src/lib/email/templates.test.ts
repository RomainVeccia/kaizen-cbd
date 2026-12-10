import { describe, it, expect } from "vitest";
import { confirmationClient, notificationJoanne, reminderClient } from "./templates";

const baseData = {
  clientName: "Marie Dupont",
  clientEmail: "marie@example.fr",
  serviceName: "RDV Doula",
  date: "lundi 14 avril 2026",
  time: "14:00",
  duration: 90,
  price: "90€",
};

describe("confirmationClient", () => {
  it("returns a subject containing the service name", () => {
    const result = confirmationClient(baseData);
    expect(result.subject).toContain("RDV Doula");
    expect(result.subject).toContain("Confirmation");
  });

  it("returns HTML containing the client name", () => {
    const result = confirmationClient(baseData);
    expect(result.html).toContain("Marie Dupont");
  });

  it("returns HTML containing booking details", () => {
    const result = confirmationClient(baseData);
    expect(result.html).toContain("lundi 14 avril 2026");
    expect(result.html).toContain("14:00");
    expect(result.html).toContain("90 min");
    expect(result.html).toContain("90€");
  });

  it("includes a cancel link when bookingId is provided", () => {
    const result = confirmationClient({ ...baseData, bookingId: "abc-123" });
    expect(result.html).toContain("/api/bookings/abc-123/cancel");
  });

  it("omits the cancel link when bookingId is not provided", () => {
    const result = confirmationClient(baseData);
    expect(result.html).not.toContain("/api/bookings/");
  });

  it("returns valid HTML with doctype", () => {
    const result = confirmationClient(baseData);
    expect(result.html).toContain("<!DOCTYPE html>");
    expect(result.html).toContain("</html>");
  });
});

describe("notificationJoanne", () => {
  const notifData = {
    ...baseData,
    clientPhone: "06 12 34 56 78",
    clientAddress: "12 rue des Lilas, 92320 Châtillon",
    clientMessage: "Premier rendez-vous, 7 mois de grossesse",
  };

  it("returns a subject with client name and service", () => {
    const result = notificationJoanne(notifData);
    expect(result.subject).toContain("Marie Dupont");
    expect(result.subject).toContain("RDV Doula");
  });

  it("returns HTML containing all client contact info", () => {
    const result = notificationJoanne(notifData);
    expect(result.html).toContain("marie@example.fr");
    expect(result.html).toContain("06 12 34 56 78");
  });

  it("includes the client message in the HTML", () => {
    const result = notificationJoanne(notifData);
    expect(result.html).toContain("Premier rendez-vous, 7 mois de grossesse");
  });

  it("handles empty client message gracefully", () => {
    const result = notificationJoanne({ ...notifData, clientMessage: "" });
    expect(result.html).not.toContain("<strong>Message");
  });

  it("includes booking details (date, time, duration, price)", () => {
    const result = notificationJoanne(notifData);
    expect(result.html).toContain("lundi 14 avril 2026");
    expect(result.html).toContain("14:00");
    expect(result.html).toContain("90 min");
    expect(result.html).toContain("90€");
  });
});

describe("reminderClient", () => {
  it("returns a subject mentioning the reminder and service", () => {
    const result = reminderClient(baseData);
    expect(result.subject).toContain("Rappel");
    expect(result.subject).toContain("RDV Doula");
  });

  it("returns HTML containing the client name", () => {
    const result = reminderClient(baseData);
    expect(result.html).toContain("Marie Dupont");
  });

  it("mentions '2 jours' in the reminder body", () => {
    const result = reminderClient(baseData);
    expect(result.html).toContain("2 jours");
  });

  it("includes a cancel link when bookingId is provided", () => {
    const result = reminderClient({ ...baseData, bookingId: "xyz-789" });
    expect(result.html).toContain("/api/bookings/xyz-789/cancel");
  });

  it("omits the cancel link when bookingId is not provided", () => {
    const result = reminderClient(baseData);
    expect(result.html).not.toContain("/api/bookings/");
  });
});
