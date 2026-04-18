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
import { useAppointments } from "@/hooks/useAppointments";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { cn } from "@/lib/utils";
import type { CreateAppointmentInput } from "@/types";
import { format } from "date-fns";
import { Calendar, Clock, MapPin, Plus, Trash2, User } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

type Apt = ReturnType<ReturnType<typeof useAppointments>["getUpcoming"]>[0];

const DELAY_CLASSES = [
  "reveal-delay-1",
  "reveal-delay-2",
  "reveal-delay-3",
  "reveal-delay-4",
  "reveal-delay-5",
  "reveal-delay-6",
] as const;

function AppointmentCard({
  apt,
  isPast,
  onDelete,
  idx,
}: {
  apt: Apt;
  isPast?: boolean;
  onDelete: (id: string) => void;
  idx: number;
}) {
  const aptDate = new Date(`${apt.date}T${apt.time}`);
  const now = new Date();
  const hoursUntil = (aptDate.getTime() - now.getTime()) / 1000 / 3600;
  const dueSoon = !isPast && hoursUntil > 0 && hoursUntil <= 24;
  const delayClass = DELAY_CLASSES[idx % DELAY_CLASSES.length];

  // Alternate slide direction: even → from left, odd → from right
  const slideClass = idx % 2 === 0 ? "slide-left" : "slide-right";

  return (
    <div
      className={cn(
        "reveal-on-scroll",
        slideClass,
        delayClass,
        "bg-card rounded-xl p-4 border shadow-card card-hover overflow-hidden relative",
        isPast
          ? "border-border opacity-60"
          : dueSoon
            ? "border-accent/50 due-soon-pulse"
            : "border-border",
      )}
      data-ocid={`appointment-card-${idx + 1}`}
    >
      {/* Top accent bar */}
      <div
        className={cn(
          "absolute top-0 left-0 right-0 h-1 rounded-t-xl",
          isPast
            ? "bg-muted"
            : dueSoon
              ? "bg-accent animate-pulse"
              : "bg-accent",
        )}
      />
      <div className="flex items-start justify-between gap-3 pt-1">
        <div className="flex gap-3 min-w-0">
          <div
            className={cn(
              "p-2 rounded-lg shrink-0 mt-0.5",
              isPast
                ? "bg-muted text-muted-foreground"
                : "bg-primary/10 text-primary",
            )}
          >
            <Calendar className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <p
              className="font-semibold text-foreground"
              style={{
                fontSize: "var(--font-label-size)",
                fontWeight: "var(--font-label-weight)",
              }}
            >
              {apt.title}
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1">
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <User className="w-3 h-3" />
                {apt.contactName}
              </span>
              {apt.location && (
                <span className="flex items-center gap-1 text-xs text-muted-foreground truncate max-w-[160px]">
                  <MapPin className="w-3 h-3 shrink-0" />
                  {apt.location}
                </span>
              )}
              <span className="flex items-center gap-1.5 text-sm font-medium text-foreground">
                <Clock className="w-3.5 h-3.5 text-accent" />
                {format(aptDate, "MMM d, yyyy")} at{" "}
                <span className="font-semibold">{apt.time}</span>
              </span>
            </div>
            {apt.notes && (
              <p className="text-xs text-muted-foreground mt-1 line-clamp-1">
                {apt.notes}
              </p>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {apt.reminderSet && !isPast && (
            <Badge className="text-xs hidden sm:flex bg-accent/20 text-accent-foreground dark:bg-accent/20 dark:text-accent border border-accent/30">
              🔔 30 min
            </Badge>
          )}
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-muted-foreground/50 hover:text-destructive hover:bg-destructive/10 hover:scale-110 transition-transform duration-150"
            onClick={() => {
              onDelete(apt.id);
              toast.success("Appointment removed");
            }}
            aria-label="Delete"
            data-ocid={`apt-delete-${apt.id}`}
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function Appointments() {
  const { createAppointment, deleteAppointment, getUpcoming, getPast } =
    useAppointments();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [form, setForm] = useState<CreateAppointmentInput>({
    title: "",
    contactName: "",
    location: "",
    date: new Date().toISOString().split("T")[0],
    time: "10:00",
    notes: "",
  });
  const [activeTab, setActiveTab] = useState<"upcoming" | "past">("upcoming");

  useEffect(() => {
    setMounted(true);
  }, []);

  const upcoming = getUpcoming();
  const past = getPast();

  // separate scroll-reveal refs for each tab panel
  const upcomingRef = useScrollReveal<HTMLDivElement>();
  const pastRef = useScrollReveal<HTMLDivElement>();

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    createAppointment(form);
    toast.success("Appointment scheduled! Reminder set for 30 min before.");
    setOpen(false);
    setForm({
      title: "",
      contactName: "",
      location: "",
      date: new Date().toISOString().split("T")[0],
      time: "10:00",
      notes: "",
    });
  };

  return (
    <div
      className="p-4 sm:p-6 space-y-5"
      style={{ opacity: mounted ? 1 : 0, transition: "opacity 0.4s ease-out" }}
      data-ocid="appointments-page"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1
            className="font-display text-2xl font-bold text-foreground tracking-tight"
            style={{ lineHeight: "var(--font-heading-lh)" }}
          >
            Appointments
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {upcoming.length} upcoming
          </p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button
              className="gap-2 btn-primary border-0"
              data-ocid="add-appointment-btn"
            >
              <Plus className="w-4 h-4" />
              Schedule
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md bg-card border-border modal-scale-in shadow-elevated">
            <DialogHeader>
              <DialogTitle className="text-foreground font-display tracking-tight">
                New Appointment
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleCreate} className="space-y-4 mt-2">
              <div className="space-y-1.5">
                <Label
                  className="text-foreground"
                  style={{
                    fontSize: "var(--font-label-size)",
                    fontWeight: "var(--font-label-weight)",
                  }}
                >
                  Title
                </Label>
                <Input
                  value={form.title}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, title: e.target.value }))
                  }
                  placeholder="Annual check-up..."
                  required
                  className="border-border input-glow"
                  data-ocid="apt-title-input"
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
                    Doctor / Contact
                  </Label>
                  <Input
                    value={form.contactName}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, contactName: e.target.value }))
                    }
                    placeholder="Dr. Smith"
                    required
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
                    Location
                  </Label>
                  <Input
                    value={form.location}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, location: e.target.value }))
                    }
                    placeholder="City Medical..."
                    className="border-border input-glow"
                  />
                </div>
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
                    Date
                  </Label>
                  <Input
                    type="date"
                    value={form.date}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, date: e.target.value }))
                    }
                    required
                    className="border-border input-glow"
                    data-ocid="apt-date-input"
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
                    Time
                  </Label>
                  <Input
                    type="time"
                    value={form.time}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, time: e.target.value }))
                    }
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
                  Notes
                </Label>
                <Textarea
                  value={form.notes}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, notes: e.target.value }))
                  }
                  placeholder="Bring test results..."
                  rows={2}
                  className="border-border input-glow"
                />
              </div>
              <p className="text-xs text-muted-foreground">
                A reminder will be automatically set 30 minutes before.
              </p>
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
                  data-ocid="apt-submit-btn"
                >
                  Schedule
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-card rounded-lg p-1 w-fit border border-border shadow-card">
        {(["upcoming", "past"] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setActiveTab(t)}
            className={cn(
              "px-4 py-1.5 rounded-md text-xs font-medium transition-all duration-200 capitalize hover:scale-105",
              activeTab === t
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground hover:bg-secondary",
            )}
            data-ocid={`apt-tab-${t}`}
          >
            {t === "upcoming"
              ? `Upcoming (${upcoming.length})`
              : `Past (${past.length})`}
          </button>
        ))}
      </div>

      {/* Content */}
      {activeTab === "upcoming" && (
        <div
          ref={upcomingRef as React.RefObject<HTMLDivElement>}
          className="space-y-3 scroll-reveal-container"
          data-ocid="upcoming-appointments"
        >
          {upcoming.length === 0 ? (
            <div
              className="bg-card rounded-xl py-12 text-center border border-border shadow-card modal-scale-in"
              data-ocid="upcoming-empty-state"
            >
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3 float-idle">
                <Calendar className="w-7 h-7 text-primary/50" />
              </div>
              <p className="text-foreground font-medium mb-1">
                No upcoming appointments
              </p>
              <p className="text-muted-foreground text-sm">
                Schedule your next appointment to stay on track
              </p>
            </div>
          ) : (
            upcoming.map((apt, idx) => (
              <AppointmentCard
                key={apt.id}
                apt={apt}
                idx={idx}
                onDelete={deleteAppointment}
              />
            ))
          )}
        </div>
      )}
      {activeTab === "past" && (
        <div
          ref={pastRef as React.RefObject<HTMLDivElement>}
          className="space-y-3 scroll-reveal-container"
          data-ocid="past-appointments"
        >
          {past.length === 0 ? (
            <div
              className="bg-card rounded-xl py-12 text-center border border-border shadow-card modal-scale-in"
              data-ocid="past-empty-state"
            >
              <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center mx-auto mb-3 float-idle">
                <Calendar className="w-7 h-7 text-muted-foreground" />
              </div>
              <p className="text-foreground font-medium mb-1">
                No past appointments
              </p>
              <p className="text-muted-foreground text-sm">
                Your appointment history will appear here
              </p>
            </div>
          ) : (
            past.map((apt, idx) => (
              <AppointmentCard
                key={apt.id}
                apt={apt}
                isPast
                idx={idx}
                onDelete={deleteAppointment}
              />
            ))
          )}
        </div>
      )}
    </div>
  );
}
