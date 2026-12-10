// Templates d'emails — confirmation et rappel

interface BookingEmailData {
  clientName: string;
  clientEmail: string;
  serviceName: string;
  date: string; // "lundi 14 avril 2026"
  time: string; // "14:00"
  duration: number; // minutes
  price: string;
  bookingId?: string;
}

/* ------------------------------------------------------------------ */
/*  Email de confirmation pour le client                                */
/* ------------------------------------------------------------------ */
export function confirmationClient(data: BookingEmailData) {
  return {
    subject: `Confirmation de ton rendez-vous — ${data.serviceName}`,
    html: `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="font-family: 'Inter', Arial, sans-serif; color: #3d2c2c; max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="text-align: center; margin-bottom: 30px;">
    <h1 style="font-family: Georgia, serif; color: #a94a30; font-size: 24px; margin: 0;">Joanne Doula</h1>
    <p style="color: #6b5454; font-size: 14px;">Accompagnante périnatale</p>
  </div>

  <div style="background: #f5ede8; border-radius: 16px; padding: 30px; margin-bottom: 20px;">
    <h2 style="font-family: Georgia, serif; color: #3d2c2c; font-size: 20px; margin: 0 0 8px 0;">
      Ton rendez-vous est confirmé !
    </h2>
    <p style="color: #6b5454; margin: 0;">
      Merci ${data.clientName}, j'ai hâte de te retrouver !
    </p>
  </div>

  <div style="background: #ffffff; border: 1px solid #efe3d8; border-radius: 16px; padding: 24px; margin-bottom: 20px;">
    <table style="width: 100%; border-collapse: collapse;">
      <tr>
        <td style="padding: 8px 0; color: #6b5454; font-size: 14px;">Prestation</td>
        <td style="padding: 8px 0; font-weight: 600; text-align: right;">${data.serviceName}</td>
      </tr>
      <tr>
        <td style="padding: 8px 0; color: #6b5454; font-size: 14px;">Date</td>
        <td style="padding: 8px 0; font-weight: 600; text-align: right;">${data.date}</td>
      </tr>
      <tr>
        <td style="padding: 8px 0; color: #6b5454; font-size: 14px;">Heure</td>
        <td style="padding: 8px 0; font-weight: 600; text-align: right;">${data.time}</td>
      </tr>
      <tr>
        <td style="padding: 8px 0; color: #6b5454; font-size: 14px;">Durée</td>
        <td style="padding: 8px 0; font-weight: 600; text-align: right;">${data.duration} min</td>
      </tr>
      <tr>
        <td style="padding: 8px 0; color: #6b5454; font-size: 14px;">Tarif</td>
        <td style="padding: 8px 0; font-weight: 600; color: #a94a30; text-align: right;">${data.price}</td>
      </tr>
    </table>
  </div>

  <p style="color: #6b5454; font-size: 14px; line-height: 1.6;">
    Si tu as des questions ou si tu souhaites modifier ce rendez-vous, n'hésite pas à me contacter par email ou par téléphone au 06 27 81 64 66.
  </p>

  ${data.bookingId ? `<p style="color: #6b5454; font-size: 12px; margin-top: 16px;">
    <a href="https://joannedoula.fr/api/bookings/${data.bookingId}/cancel" style="color: #a94a30;">Annuler ce rendez-vous</a> (possible jusqu'à 48h avant)
  </p>` : ""}

  <p style="color: #6b5454; font-size: 14px;">
    À très vite !<br>
    <strong style="color: #3d2c2c;">Joanne</strong>
  </p>

  <hr style="border: none; border-top: 1px solid #efe3d8; margin: 30px 0 15px;">
  <p style="color: #6b5454; font-size: 11px; text-align: center;">
    Joanne Debeaupte EI — Doula et accompagnante périnatale<br>
    Châtillon (92) · 06 27 81 64 66 · contact@joannedoula.fr
  </p>
</body>
</html>`,
  };
}

/* ------------------------------------------------------------------ */
/*  Email de notification pour Joanne                                   */
/* ------------------------------------------------------------------ */
export function notificationJoanne(data: BookingEmailData & { clientPhone: string; clientAddress: string; clientMessage: string }) {
  return {
    subject: `Nouveau RDV confirmé — ${data.clientName} (${data.serviceName})`,
    html: `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="font-family: Arial, sans-serif; color: #3d2c2c; max-width: 600px; margin: 0 auto; padding: 20px;">
  <h2 style="color: #a94a30;">Nouveau rendez-vous confirmé</h2>

  <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
    <tr><td style="padding: 6px 0; font-weight: bold;">Client</td><td>${data.clientName}</td></tr>
    <tr><td style="padding: 6px 0; font-weight: bold;">Email</td><td><a href="mailto:${data.clientEmail}">${data.clientEmail}</a></td></tr>
    <tr><td style="padding: 6px 0; font-weight: bold;">Téléphone</td><td><a href="tel:${data.clientPhone}">${data.clientPhone}</a></td></tr>
    ${data.clientAddress ? `<tr><td style="padding: 6px 0; font-weight: bold;">${data.duration <= 30 ? "Ville" : "Adresse"}</td><td>${data.clientAddress}</td></tr>` : ""}
    <tr><td style="padding: 6px 0; font-weight: bold;">Prestation</td><td>${data.serviceName}</td></tr>
    <tr><td style="padding: 6px 0; font-weight: bold;">Date</td><td>${data.date} à ${data.time}</td></tr>
    <tr><td style="padding: 6px 0; font-weight: bold;">Durée</td><td>${data.duration} min</td></tr>
    <tr><td style="padding: 6px 0; font-weight: bold;">Tarif</td><td>${data.price}</td></tr>
  </table>

  ${data.clientMessage ? `<p><strong>Message :</strong><br>${data.clientMessage}</p>` : ""}
</body>
</html>`,
  };
}

/* ------------------------------------------------------------------ */
/*  Email de rappel J-2 pour le client                                  */
/* ------------------------------------------------------------------ */
export function reminderClient(data: BookingEmailData) {
  return {
    subject: `Rappel — Ton rendez-vous dans 2 jours (${data.serviceName})`,
    html: `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="font-family: 'Inter', Arial, sans-serif; color: #3d2c2c; max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="text-align: center; margin-bottom: 30px;">
    <h1 style="font-family: Georgia, serif; color: #a94a30; font-size: 24px; margin: 0;">Joanne Doula</h1>
  </div>

  <div style="background: #f5ede8; border-radius: 16px; padding: 30px; margin-bottom: 20px;">
    <h2 style="font-family: Georgia, serif; color: #3d2c2c; font-size: 20px; margin: 0 0 8px 0;">
      Petit rappel pour dans 2 jours !
    </h2>
    <p style="color: #6b5454; margin: 0;">
      ${data.clientName}, on se retrouve dans 2 jours pour ton rendez-vous.
    </p>
  </div>

  <div style="background: #ffffff; border: 1px solid #efe3d8; border-radius: 16px; padding: 24px; margin-bottom: 20px;">
    <p style="margin: 0;"><strong>${data.serviceName}</strong></p>
    <p style="margin: 4px 0 0; color: #6b5454;">${data.date} à ${data.time} · ${data.duration} min</p>
  </div>

  <p style="color: #6b5454; font-size: 14px; line-height: 1.6;">
    En cas d'empêchement, préviens-moi au plus tôt par email ou au 06 27 81 64 66.
  </p>

  ${data.bookingId ? `<p style="color: #6b5454; font-size: 12px;">
    <a href="https://joannedoula.fr/api/bookings/${data.bookingId}/cancel" style="color: #a94a30;">Annuler ce rendez-vous</a> (possible jusqu'à 48h avant)
  </p>` : ""}

  <p style="color: #6b5454; font-size: 14px;">
    J'ai hâte !<br>
    <strong style="color: #3d2c2c;">Joanne</strong>
  </p>

  <hr style="border: none; border-top: 1px solid #efe3d8; margin: 30px 0 15px;">
  <p style="color: #6b5454; font-size: 11px; text-align: center;">
    Joanne Debeaupte EI — Doula et accompagnante périnatale<br>
    Châtillon (92) · 06 27 81 64 66 · contact@joannedoula.fr
  </p>
</body>
</html>`,
  };
}
