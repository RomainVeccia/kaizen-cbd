// Module de prise de RDV custom — types et données

export interface DaySchedule {
  enabled: boolean;
  startTime: string; // "09:00"
  endTime: string; // "18:00"
  breakStart: string; // "12:00"
  breakEnd: string; // "13:00"
}

export interface WeekSchedule {
  [key: string]: DaySchedule;
  lundi: DaySchedule;
  mardi: DaySchedule;
  mercredi: DaySchedule;
  jeudi: DaySchedule;
  vendredi: DaySchedule;
  samedi: DaySchedule;
  dimanche: DaySchedule;
}

export interface AppointmentType {
  id: string;
  name: string;
  duration: number; // en minutes
  price: string;
  color: string;
  description: string;
  enabled: boolean;
  available_days: string | null; // "lundi,mardi,mercredi" etc. — null = tous les jours
}

export interface Booking {
  id: string;
  date: string; // "2026-03-28"
  time: string; // "14:00"
  appointmentTypeId: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  status: "confirmed" | "pending" | "cancelled";
  createdAt: string;
}

// Données par défaut
export const defaultSchedule: WeekSchedule = {
  lundi: {
    enabled: true,
    startTime: "09:00",
    endTime: "18:00",
    breakStart: "12:00",
    breakEnd: "13:00",
  },
  mardi: {
    enabled: true,
    startTime: "09:00",
    endTime: "18:00",
    breakStart: "12:00",
    breakEnd: "13:00",
  },
  mercredi: {
    enabled: true,
    startTime: "09:00",
    endTime: "18:00",
    breakStart: "12:00",
    breakEnd: "13:00",
  },
  jeudi: {
    enabled: true,
    startTime: "09:00",
    endTime: "18:00",
    breakStart: "12:00",
    breakEnd: "13:00",
  },
  vendredi: {
    enabled: true,
    startTime: "09:00",
    endTime: "17:00",
    breakStart: "12:00",
    breakEnd: "13:00",
  },
  samedi: {
    enabled: true,
    startTime: "09:00",
    endTime: "13:00",
    breakStart: "",
    breakEnd: "",
  },
  dimanche: {
    enabled: false,
    startTime: "",
    endTime: "",
    breakStart: "",
    breakEnd: "",
  },
};

export const defaultAppointmentTypes: AppointmentType[] = [
  {
    id: "0",
    name: "Appel Découverte",
    duration: 30,
    price: "Gratuit",
    color: "#c9a96e",
    description: "Premier échange téléphonique ou visio de 30 minutes, offert et sans engagement",
    enabled: true,
    available_days: null,
  },
  {
    id: "1",
    name: "RDV Doula",
    duration: 90,
    price: "90€",
    color: "#7a8b6f",
    description: "Écoute et soutien à domicile pendant ta grossesse ou en post-partum",
    enabled: true,
    available_days: null,
  },
  {
    id: "2",
    name: "Massage Rebozo",
    duration: 90,
    price: "110€",
    color: "#a94a30",
    description: "Massage enveloppant et berçant d'origine mexicaine",
    enabled: true,
    available_days: null,
  },
  {
    id: "3",
    name: "Récit de naissance",
    duration: 120,
    price: "300€",
    color: "#1a2744",
    description: "Enregistrement audio de ton histoire de naissance",
    enabled: true,
    available_days: null,
  },
  {
    id: "4",
    name: "Cuisine postnatale",
    duration: 180,
    price: "Sur devis",
    color: "#6b5454",
    description: "Repas nourrissants adaptés au post-partum",
    enabled: true,
    available_days: null,
  },
];

export const demoBookings: Booking[] = [
  {
    id: "1",
    date: "2026-03-28",
    time: "14:00",
    appointmentTypeId: "1",
    name: "Marie Dupont",
    email: "marie.dupont@email.fr",
    phone: "06 12 34 56 78",
    message: "Premier rendez-vous, 7 mois de grossesse",
    status: "confirmed",
    createdAt: "2026-03-20",
  },
  {
    id: "2",
    date: "2026-03-29",
    time: "10:00",
    appointmentTypeId: "2",
    name: "Sophie Martin",
    email: "sophie.martin@email.fr",
    phone: "06 98 76 54 32",
    message: "Post-partum, 3 semaines après naissance",
    status: "confirmed",
    createdAt: "2026-03-22",
  },
  {
    id: "3",
    date: "2026-04-02",
    time: "15:30",
    appointmentTypeId: "1",
    name: "Laura Bernard",
    email: "laura.b@email.fr",
    phone: "06 11 22 33 44",
    message: "",
    status: "pending",
    createdAt: "2026-03-23",
  },
];

// Utilitaires

export function getTimeSlots(
  day: DaySchedule,
  duration: number
): string[] {
  if (!day.enabled) return [];

  const slots: string[] = [];
  const [startH, startM] = day.startTime.split(":").map(Number);
  const [endH, endM] = day.endTime.split(":").map(Number);
  const startMinutes = startH * 60 + startM;
  const endMinutes = endH * 60 + endM;

  let breakStart = -1;
  let breakEnd = -1;
  if (day.breakStart && day.breakEnd) {
    const [bsH, bsM] = day.breakStart.split(":").map(Number);
    const [beH, beM] = day.breakEnd.split(":").map(Number);
    breakStart = bsH * 60 + bsM;
    breakEnd = beH * 60 + beM;
  }

  for (let t = startMinutes; t + duration <= endMinutes; t += 30) {
    // Vérifier que le créneau ne chevauche pas la pause
    if (breakStart >= 0) {
      if (t < breakEnd && t + duration > breakStart) continue;
    }
    const h = Math.floor(t / 60);
    const m = t % 60;
    slots.push(`${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}`);
  }

  return slots;
}

export function getDayName(date: Date): string {
  const days = [
    "dimanche",
    "lundi",
    "mardi",
    "mercredi",
    "jeudi",
    "vendredi",
    "samedi",
  ];
  return days[date.getDay()];
}

export function formatDateFr(date: Date): string {
  return date.toLocaleDateString("fr-FR", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}
