import type { Appointment, CreateAppointmentInput } from "@/types";
import { useCallback, useState } from "react";

function futureDate(daysAhead: number): string {
  const d = new Date();
  d.setDate(d.getDate() + daysAhead);
  return d.toISOString().split("T")[0];
}

function pastDate(daysAgo: number): string {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  return d.toISOString().split("T")[0];
}

const INITIAL_APPOINTMENTS: Appointment[] = [
  {
    id: "apt-1",
    userId: "user-001",
    title: "Annual Physical Check-up",
    contactName: "Dr. Sarah Chen",
    location: "City Medical Center, Floor 3",
    date: futureDate(2),
    time: "10:30",
    notes: "Bring blood test results from last month.",
    reminderSet: true,
    createdAt: Date.now() - 3 * 24 * 60 * 60 * 1000,
  },
  {
    id: "apt-2",
    userId: "user-001",
    title: "Dental Cleaning",
    contactName: "Dr. Mark Thompson",
    location: "Bright Smile Dental, 45 Park Ave",
    date: futureDate(7),
    time: "14:00",
    notes: "Remember to floss before the appointment.",
    reminderSet: true,
    createdAt: Date.now() - 2 * 24 * 60 * 60 * 1000,
  },
  {
    id: "apt-3",
    userId: "user-001",
    title: "Nutritionist Consultation",
    contactName: "Dr. Priya Sharma",
    location: "Wellness Hub, Suite 202",
    date: futureDate(14),
    time: "11:00",
    notes: "Bring food diary from the past two weeks.",
    reminderSet: false,
    createdAt: Date.now() - 1 * 24 * 60 * 60 * 1000,
  },
  {
    id: "apt-4",
    userId: "user-001",
    title: "Eye Examination",
    contactName: "Dr. James Park",
    location: "Clear Vision Clinic",
    date: pastDate(5),
    time: "09:00",
    notes: "Prescription updated, new glasses ordered.",
    reminderSet: true,
    createdAt: Date.now() - 20 * 24 * 60 * 60 * 1000,
  },
  {
    id: "apt-5",
    userId: "user-001",
    title: "Physical Therapy Session",
    contactName: "Alex Rivera, PT",
    location: "Active Recovery Center",
    date: pastDate(10),
    time: "15:30",
    notes: "Lower back rehabilitation exercises completed.",
    reminderSet: true,
    createdAt: Date.now() - 25 * 24 * 60 * 60 * 1000,
  },
];

let appointmentStore: Appointment[] = [...INITIAL_APPOINTMENTS];

export const getAppointmentsSnapshot = () => appointmentStore;

export function useAppointments() {
  const [appointments, setAppointments] =
    useState<Appointment[]>(appointmentStore);

  const today = new Date().toISOString().split("T")[0];

  const createAppointment = useCallback((input: CreateAppointmentInput) => {
    const apt: Appointment = {
      id: `apt-${Date.now()}`,
      userId: "user-001",
      ...input,
      reminderSet: true,
      createdAt: Date.now(),
    };
    appointmentStore = [apt, ...appointmentStore];
    setAppointments([...appointmentStore]);
    return apt;
  }, []);

  const deleteAppointment = useCallback((id: string) => {
    appointmentStore = appointmentStore.filter((a) => a.id !== id);
    setAppointments([...appointmentStore]);
  }, []);

  const getUpcoming = useCallback(() => {
    return appointmentStore
      .filter((a) => a.date >= today)
      .sort((a, b) =>
        `${a.date}T${a.time}`.localeCompare(`${b.date}T${b.time}`),
      );
  }, [today]);

  const getPast = useCallback(() => {
    return appointmentStore
      .filter((a) => a.date < today)
      .sort((a, b) =>
        `${b.date}T${b.time}`.localeCompare(`${a.date}T${a.time}`),
      );
  }, [today]);

  return {
    appointments,
    createAppointment,
    deleteAppointment,
    getUpcoming,
    getPast,
  };
}
