import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useMedicines } from "@/hooks/useMedicines";
import { useCountUp, useScrollReveal } from "@/hooks/useScrollReveal";
import { cn } from "@/lib/utils";
import { acknowledgeAlert } from "@/services/pollingService";
import type { CreateMedicineInput } from "@/types";
import { Check, Clock, Pill, Plus, Trash2, X } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

const DELAY_CLASSES = [
  "reveal-delay-1",
  "reveal-delay-2",
  "reveal-delay-3",
  "reveal-delay-4",
  "reveal-delay-5",
  "reveal-delay-6",
] as const;

export default function Medicines() {
  const {
    medicines,
    doseLogs: _doseLogs,
    createMedicine,
    deleteMedicine,
    logDose,
    getMissedDoseCount,
    getTodayDoseLogs,
  } = useMedicines();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [timesText, setTimesText] = useState("08:00");
  const [form, setForm] = useState<Omit<CreateMedicineInput, "times">>({
    name: "",
    dosage: "",
    timesPerDay: 1,
    startDate: new Date().toISOString().split("T")[0],
    endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
      .toISOString()
      .split("T")[0],
    notes: "",
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  const today = new Date().toISOString().split("T")[0];
  const todayLogs = getTodayDoseLogs();
  const missedCount = getMissedDoseCount();

  // scroll-reveal ref for the cards section
  const cardsRef = useScrollReveal<HTMLDivElement>();
  // count-up for missed doses
  const missedRef = useCountUp(missedCount, 800, mounted && missedCount > 0);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const times = timesText
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);
    createMedicine({ ...form, times, timesPerDay: times.length });
    toast.success(`${form.name} added!`);
    setOpen(false);
    setForm({
      name: "",
      dosage: "",
      timesPerDay: 1,
      startDate: today,
      endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
        .toISOString()
        .split("T")[0],
      notes: "",
    });
    setTimesText("08:00");
  };

  return (
    <div
      className="p-4 sm:p-6 space-y-5"
      style={{ opacity: mounted ? 1 : 0, transition: "opacity 0.4s ease-out" }}
      data-ocid="medicines-page"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1
            className="font-display text-2xl font-bold text-foreground tracking-tight"
            style={{ lineHeight: "var(--font-heading-lh)" }}
          >
            Medicine Reminders
          </h1>
          <div className="flex items-center gap-3 mt-0.5">
            <p className="text-sm text-muted-foreground">
              {medicines.length} medicines tracked
            </p>
            {missedCount > 0 && (
              <Badge
                variant="destructive"
                className={cn("text-xs", missedCount > 0 && "pulse-dot")}
              >
                <span ref={missedRef}>{missedCount}</span> missed doses
              </Badge>
            )}
          </div>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button
              className="gap-2 btn-primary border-0"
              data-ocid="add-medicine-btn"
            >
              <Plus className="w-4 h-4" />
              Add Medicine
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md bg-card border-border modal-scale-in shadow-elevated">
            <DialogHeader>
              <DialogTitle className="text-foreground font-display tracking-tight">
                Add Medicine
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleCreate} className="space-y-4 mt-2">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label
                    className="text-foreground"
                    style={{
                      fontSize: "var(--font-label-size)",
                      fontWeight: "var(--font-label-weight)",
                    }}
                  >
                    Medicine Name
                  </Label>
                  <Input
                    value={form.name}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, name: e.target.value }))
                    }
                    placeholder="Vitamin D3"
                    required
                    className="border-border input-glow"
                    data-ocid="medicine-name-input"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label
                    className="text-foreground"
                    style={{
                      fontSize: "var(--font-label-size)",
                      fontWeight: "var(--font-label-weight)",
                    }}
                  >
                    Dosage
                  </Label>
                  <Input
                    value={form.dosage}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, dosage: e.target.value }))
                    }
                    placeholder="500mg"
                    required
                    className="border-border input-glow"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label
                  className="text-foreground"
                  style={{
                    fontSize: "var(--font-label-size)",
                    fontWeight: "var(--font-label-weight)",
                  }}
                >
                  Times (comma-separated, e.g. 08:00, 20:00)
                </Label>
                <Input
                  value={timesText}
                  onChange={(e) => setTimesText(e.target.value)}
                  placeholder="08:00, 20:00"
                  className="border-border input-glow"
                  data-ocid="medicine-times-input"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label
                    className="text-foreground"
                    style={{
                      fontSize: "var(--font-label-size)",
                      fontWeight: "var(--font-label-weight)",
                    }}
                  >
                    Start Date
                  </Label>
                  <Input
                    type="date"
                    value={form.startDate}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, startDate: e.target.value }))
                    }
                    className="border-border input-glow"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label
                    className="text-foreground"
                    style={{
                      fontSize: "var(--font-label-size)",
                      fontWeight: "var(--font-label-weight)",
                    }}
                  >
                    End Date
                  </Label>
                  <Input
                    type="date"
                    value={form.endDate}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, endDate: e.target.value }))
                    }
                    className="border-border input-glow"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label
                  className="text-foreground"
                  style={{
                    fontSize: "var(--font-label-size)",
                    fontWeight: "var(--font-label-weight)",
                  }}
                >
                  Notes
                </Label>
                <Textarea
                  value={form.notes}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, notes: e.target.value }))
                  }
                  placeholder="Take with food..."
                  rows={2}
                  className="border-border input-glow"
                />
              </div>
              <div className="flex justify-end gap-2">
                <Button
                  type="button"
                  variant="ghost"
                  className="text-muted-foreground"
                  onClick={() => setOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="btn-primary border-0"
                  data-ocid="medicine-submit-btn"
                >
                  Add Medicine
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div
        ref={cardsRef as React.RefObject<HTMLDivElement>}
        className="space-y-3 scroll-reveal-container"
      >
        {medicines.length === 0 ? (
          <div
            className="bg-card rounded-xl py-12 text-center border border-border shadow-card modal-scale-in"
            data-ocid="medicines-empty-state"
          >
            <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3 float-idle">
              <Pill className="w-7 h-7 text-primary/50" />
            </div>
            <p className="text-foreground font-medium mb-1">
              No medicines added yet
            </p>
            <p className="text-muted-foreground text-sm">
              Track your daily medicines and doses
            </p>
          </div>
        ) : (
          medicines.map((med, idx) => {
            const medTodayLogs = todayLogs.filter(
              (l) => l.medicineId === med.id,
            );
            const delayClass = DELAY_CLASSES[idx % DELAY_CLASSES.length];
            return (
              <div
                key={med.id}
                className={cn(
                  "reveal-on-scroll roll-in",
                  delayClass,
                  "bg-card rounded-xl p-4 border-l-4 border-l-accent border border-border shadow-card card-hover",
                )}
                data-ocid={`medicine-card-${idx + 1}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="p-2 rounded-lg bg-primary/10 text-primary shrink-0">
                      <Pill className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p
                          className="font-semibold text-foreground"
                          style={{
                            fontSize: "var(--font-label-size)",
                            fontWeight: "var(--font-label-weight)",
                          }}
                        >
                          {med.name}
                        </p>
                        <span className="badge-gradient text-xs">Active</span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {med.dosage} — {med.timesPerDay}x daily
                      </p>
                      {med.notes && (
                        <p className="text-xs text-muted-foreground mt-0.5 truncate">
                          {med.notes}
                        </p>
                      )}
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-muted-foreground/50 hover:text-destructive hover:bg-destructive/10 shrink-0 hover:scale-110 transition-transform duration-150"
                    onClick={() => {
                      deleteMedicine(med.id);
                      toast.success("Medicine removed");
                    }}
                    aria-label="Delete"
                    data-ocid={`medicine-delete-${med.id}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>

                {/* Dose log entries — slide in from right */}
                <div className="mt-3 flex flex-wrap gap-2">
                  {med.times.map((time, ti) => {
                    const log = medTodayLogs.find(
                      (l) => l.scheduledTime === time,
                    );
                    const status = log?.status ?? "pending";
                    const doseDelay = DELAY_CLASSES[ti % DELAY_CLASSES.length];
                    return (
                      <div
                        key={time}
                        className={cn(
                          "reveal-on-scroll slide-right",
                          doseDelay,
                          "flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-all duration-200",
                          status === "taken"
                            ? "bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-400 dark:border-emerald-800"
                            : status === "missed"
                              ? "bg-destructive/10 text-destructive border-destructive/20"
                              : "bg-secondary text-muted-foreground border-border",
                        )}
                      >
                        <Clock className="w-3 h-3" />
                        <span className="font-medium">{time}</span>
                        {status === "pending" && (
                          <div className="flex gap-1 ml-1">
                            <button
                              type="button"
                              className="hover:text-emerald-600 transition-colors duration-200 hover:scale-110"
                              onClick={() => {
                                acknowledgeAlert(`medicine-${med.id}-${time}`);
                                logDose(med.id, time, "taken");
                                toast.success("Dose taken!");
                              }}
                              aria-label="Mark taken"
                              data-ocid={`dose-taken-${med.id}-${time}`}
                            >
                              <Check className="w-3 h-3" />
                            </button>
                            <button
                              type="button"
                              className="hover:text-destructive transition-colors duration-200 hover:scale-110"
                              onClick={() => {
                                acknowledgeAlert(`medicine-${med.id}-${time}`);
                                logDose(med.id, time, "missed");
                                toast.error("Dose marked missed");
                              }}
                              aria-label="Mark missed"
                              data-ocid={`dose-missed-${med.id}-${time}`}
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </div>
                        )}
                        {status !== "pending" && (
                          <span className="ml-1">
                            {status === "taken" ? "✓" : "✗"}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
