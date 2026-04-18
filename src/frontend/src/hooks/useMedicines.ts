import type { CreateMedicineInput, DoseLog, Medicine } from "@/types";
import { useCallback, useState } from "react";

const INITIAL_MEDICINES: Medicine[] = [
  {
    id: "med-1",
    userId: "user-001",
    name: "Vitamin D3",
    dosage: "2000 IU",
    timesPerDay: 1,
    times: ["08:00"],
    startDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
      .toISOString()
      .split("T")[0],
    endDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000)
      .toISOString()
      .split("T")[0],
    notes: "Take with breakfast for better absorption.",
    createdAt: Date.now() - 30 * 24 * 60 * 60 * 1000,
  },
  {
    id: "med-2",
    userId: "user-001",
    name: "Omega-3 Fish Oil",
    dosage: "1000mg",
    timesPerDay: 2,
    times: ["08:00", "20:00"],
    startDate: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000)
      .toISOString()
      .split("T")[0],
    endDate: new Date(Date.now() + 76 * 24 * 60 * 60 * 1000)
      .toISOString()
      .split("T")[0],
    notes: "Take with meals to reduce fishy aftertaste.",
    createdAt: Date.now() - 14 * 24 * 60 * 60 * 1000,
  },
  {
    id: "med-3",
    userId: "user-001",
    name: "Magnesium Glycinate",
    dosage: "400mg",
    timesPerDay: 1,
    times: ["21:00"],
    startDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
      .toISOString()
      .split("T")[0],
    endDate: new Date(Date.now() + 23 * 24 * 60 * 60 * 1000)
      .toISOString()
      .split("T")[0],
    notes: "Take before bed to improve sleep quality.",
    createdAt: Date.now() - 7 * 24 * 60 * 60 * 1000,
  },
];

const today = new Date().toISOString().split("T")[0];
const INITIAL_DOSE_LOGS: DoseLog[] = [
  {
    id: "dose-1",
    userId: "user-001",
    medicineId: "med-1",
    medicineName: "Vitamin D3",
    scheduledTime: "08:00",
    status: "taken",
    loggedAt: Date.now() - 2 * 60 * 60 * 1000,
    date: today,
  },
  {
    id: "dose-2",
    userId: "user-001",
    medicineId: "med-2",
    medicineName: "Omega-3 Fish Oil",
    scheduledTime: "08:00",
    status: "taken",
    loggedAt: Date.now() - 2 * 60 * 60 * 1000,
    date: today,
  },
];

let medicineStore: Medicine[] = [...INITIAL_MEDICINES];
let doseLogStore: DoseLog[] = [...INITIAL_DOSE_LOGS];

export const getMedicinesSnapshot = () => medicineStore;

export function useMedicines() {
  const [medicines, setMedicines] = useState<Medicine[]>(medicineStore);
  const [doseLogs, setDoseLogs] = useState<DoseLog[]>(doseLogStore);

  const createMedicine = useCallback((input: CreateMedicineInput) => {
    const medicine: Medicine = {
      id: `med-${Date.now()}`,
      userId: "user-001",
      ...input,
      createdAt: Date.now(),
    };
    medicineStore = [medicine, ...medicineStore];
    setMedicines([...medicineStore]);
    return medicine;
  }, []);

  const deleteMedicine = useCallback((id: string) => {
    medicineStore = medicineStore.filter((m) => m.id !== id);
    setMedicines([...medicineStore]);
  }, []);

  const logDose = useCallback(
    (medicineId: string, scheduledTime: string, status: "taken" | "missed") => {
      const med = medicineStore.find((m) => m.id === medicineId);
      if (!med) return;
      const doseDate = new Date().toISOString().split("T")[0];
      const existing = doseLogStore.find(
        (d) =>
          d.medicineId === medicineId &&
          d.scheduledTime === scheduledTime &&
          d.date === doseDate,
      );
      if (existing) {
        doseLogStore = doseLogStore.map((d) =>
          d.id === existing.id ? { ...d, status, loggedAt: Date.now() } : d,
        );
      } else {
        const log: DoseLog = {
          id: `dose-${Date.now()}`,
          userId: "user-001",
          medicineId,
          medicineName: med.name,
          scheduledTime,
          status,
          loggedAt: Date.now(),
          date: doseDate,
        };
        doseLogStore = [log, ...doseLogStore];
      }
      setDoseLogs([...doseLogStore]);
    },
    [],
  );

  const getMissedDoseCount = useCallback(() => {
    return doseLogStore.filter((d) => d.status === "missed").length;
  }, []);

  const getTodayDoseLogs = useCallback(() => {
    const doseDate = new Date().toISOString().split("T")[0];
    return doseLogStore.filter((d) => d.date === doseDate);
  }, []);

  return {
    medicines,
    doseLogs,
    createMedicine,
    deleteMedicine,
    logDose,
    getMissedDoseCount,
    getTodayDoseLogs,
  };
}
