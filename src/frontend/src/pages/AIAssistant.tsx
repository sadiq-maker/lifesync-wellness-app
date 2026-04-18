import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { HABIT_GOALS, useHabits } from "@/hooks/useHabits";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useSessionTimeout } from "@/hooks/useSessionTimeout";
import { useTasks } from "@/hooks/useTasks";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/stores/authStore";
import {
  Bot,
  Brain,
  CheckCircle2,
  Droplets,
  Dumbbell,
  Heart,
  LayoutDashboard,
  Loader2,
  MessageSquare,
  Send,
  Trash2,
  TrendingUp,
  User2,
  Zap,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";

// ─── Types ────────────────────────────────────────────────────────────────────
interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: number;
}

interface Suggestion {
  id: string;
  icon: React.ElementType;
  title: string;
  description: string;
  category: "workout" | "routine" | "wellness";
  acknowledged: boolean;
}

// ─── Static data ──────────────────────────────────────────────────────────────
const INITIAL_SUGGESTIONS: Suggestion[] = [
  {
    id: "s1",
    icon: Dumbbell,
    title: "20-Min Morning HIIT",
    description:
      "High-intensity intervals to boost metabolism and energy for the day. Alternate 30s work / 15s rest.",
    category: "workout",
    acknowledged: false,
  },
  {
    id: "s2",
    icon: Dumbbell,
    title: "Evening Yoga Flow",
    description:
      "A 15-minute restorative yoga session to release tension and prepare your body for sleep.",
    category: "workout",
    acknowledged: false,
  },
  {
    id: "s3",
    icon: Dumbbell,
    title: "10-Min Walk Break",
    description:
      "A short walk mid-afternoon improves focus and reduces sitting-related fatigue.",
    category: "workout",
    acknowledged: false,
  },
  {
    id: "s4",
    icon: Brain,
    title: "Pomodoro Technique",
    description:
      "Work in 25-minute focused blocks with 5-minute breaks. Complete 4 rounds before taking a longer rest.",
    category: "routine",
    acknowledged: false,
  },
  {
    id: "s5",
    icon: Brain,
    title: "Weekly Review Ritual",
    description:
      "Spend 20 minutes every Sunday reviewing completed tasks and planning the upcoming week.",
    category: "routine",
    acknowledged: false,
  },
  {
    id: "s6",
    icon: Brain,
    title: "Priority Batching",
    description:
      "Group similar tasks together to minimize context-switching and improve deep work quality.",
    category: "routine",
    acknowledged: false,
  },
  {
    id: "s7",
    icon: Heart,
    title: "4-7-8 Breathing",
    description:
      "Inhale 4 counts, hold 7, exhale 8. Repeat 4 cycles to activate the parasympathetic nervous system.",
    category: "wellness",
    acknowledged: false,
  },
  {
    id: "s8",
    icon: Droplets,
    title: "Hydration Schedule",
    description:
      "Drink 500ml water immediately after waking, then a glass every 90 minutes throughout the day.",
    category: "wellness",
    acknowledged: false,
  },
  {
    id: "s9",
    icon: Heart,
    title: "Sleep Optimization",
    description:
      "Set a consistent bedtime 30 minutes earlier. Avoid screens 1 hour before bed to improve sleep quality.",
    category: "wellness",
    acknowledged: false,
  },
];

const WORKOUTS = [
  { name: "Morning Stretch", duration: "10 min", intensity: "Low", icon: "🌅" },
  { name: "HIIT Cardio", duration: "20 min", intensity: "High", icon: "🔥" },
  { name: "Yoga Flow", duration: "30 min", intensity: "Medium", icon: "🧘" },
  {
    name: "Core Strength",
    duration: "15 min",
    intensity: "Medium",
    icon: "💪",
  },
  { name: "Evening Walk", duration: "30 min", intensity: "Low", icon: "🚶" },
  { name: "Power Cycling", duration: "45 min", intensity: "High", icon: "🚴" },
];

const INTENSITY_BADGE: Record<string, string> = {
  Low: "bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-400 dark:border-emerald-800",
  Medium:
    "bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-900/30 dark:text-amber-400 dark:border-amber-800",
  High: "bg-rose-100 text-rose-700 border-rose-200 dark:bg-rose-900/30 dark:text-rose-400 dark:border-rose-800",
};

const TABS = [
  { value: "workout", label: "💪 Workouts" },
  { value: "routine", label: "🧠 Routine" },
  { value: "wellness", label: "❤️ Wellness" },
  { value: "library", label: "📚 Library" },
] as const;
type TabValue = (typeof TABS)[number]["value"];

// ─── Fake backend calls (local simulation) ───────────────────────────────────
async function fakeSendMessage(
  sessionId: string,
  message: string,
): Promise<string> {
  void sessionId;
  const lower = message.toLowerCase();
  const responses: [RegExp, string][] = [
    [
      /habit|routine/i,
      `Love that you're thinking about habits — that mindset alone puts you ahead! 🌱

The secret is to start tiny. Attach your new habit to something you already do every day — like meditating right after brushing your teeth. Keep it under 2 minutes at first; showing up consistently matters far more than duration.

Track your streak in LifeSync's Habit Tracker to stay motivated — you'll naturally resist breaking the chain.

What specific habit are you trying to build? I'd love to help you make it stick! 💪`,
    ],
    [
      /sleep|tired/i,
      `Oh, sleep is so foundational — I'm really glad you're paying attention to it! 😴✨

The single most powerful thing you can do: keep a consistent wake time every day, even on weekends. This anchors your circadian rhythm fast. Pair that with no screens 30–60 minutes before bed to let melatonin kick in naturally.

Small changes here make a noticeable difference within just a few days.

Are you struggling to fall asleep, stay asleep, or wake up feeling rested? Tell me more! 💙`,
    ],
    [
      /water|hydrat/i,
      `Hydration is such a quick win — I love that you're focusing on it! 💧

Start every morning with a full glass of water before anything else (coffee included). Then keep a visible water bottle on your desk and set a reminder every 90 minutes. Those two habits alone cover most people's hydration needs.

Your urine should look pale yellow — that's your easiest daily check.

Are you using LifeSync's habit tracker to log your water? It really helps build the routine! 😊`,
    ],
    [
      /stress|anxiety|overwhelm/i,
      `I really hear you — what you're feeling is completely valid, and reaching out takes courage. 💙

Right now, try 4-7-8 breathing: inhale for 4 counts, hold for 7, exhale slowly for 8. Repeat 4 times. It activates your body's calm switch within minutes and you can do it anywhere.

For the longer term, even a 10-minute daily walk significantly lowers cortisol levels over time.

Is your stress more mental overwhelm, physical tension, or emotional? Knowing helps me give you better guidance! 🌿`,
    ],
    [
      /exercise|workout|gym/i,
      `Yes — love the energy! Exercise is genuinely one of the best things you can do for both mind and body. 🏃‍♀️✨

Start smaller than feels necessary: three 15-minute walks a week is a perfect foundation. Consistency at a modest level will always beat an intense plan that burns out after two weeks.

Log it in LifeSync's Habit Tracker and set a reminder for your preferred time so it becomes automatic.

What kind of movement do you enjoy most? I'll help you build around that! 💪`,
    ],
    [
      /diet|nutrition/i,
      `Great area to focus on — and it doesn't have to feel restrictive! 🥗✨

One powerful shift: focus on adding, not cutting. Add a protein source to every meal (eggs, legumes, Greek yogurt) and one extra vegetable per day. When you crowd in the good stuff, the rest naturally balances out.

The 80/20 rule works brilliantly here — eat nourishing whole foods 80% of the time and enjoy the rest guilt-free.

Are you looking to boost energy, manage weight, or improve digestion? I can tailor this further! 🌿`,
    ],
    [
      /motivat/i,
      `Such an important topic — and here's the key insight that changes everything! 🔥

Motivation follows action, it doesn't come before it. Don't wait to feel motivated — take one tiny action first, and the momentum builds from there. Make the smallest possible version of your goal your starting point.

Also: design your environment so the healthy choice is the easy choice. Small friction reductions make a massive difference over time.

What specific goal are you finding it hard to stay motivated about? Let's tackle it together! 💙`,
    ],
    [
      /task|productivity/i,
      `Oh, this is my favorite — productivity done right is about energy and focus, not just doing more! 🎯

Each morning, identify the ONE task that matters most and protect time for it before anything else. Pair that with the Pomodoro method — 25 minutes of focused work, 5-minute break — to stay sharp without burning out.

Use LifeSync's Task Manager to capture everything so your mind stays clear for actual work.

Are you dealing more with procrastination, too many tasks, or losing focus? I can go deeper on whichever! ✨`,
    ],
    [
      /how are you|what'?s up|wassup|you good|how'?s it going|how do you do/i,
      `Honestly? I'm doing wonderfully — and even more so now that you're here! 😄✨

I'm LifeSync Coach, always buzzing with good vibes and ready to chat about literally anything — wellness tips, your day, random thoughts, movie recommendations, jokes, you name it.

Think of me as that one friend who's always available, never judges, and somehow always has a decent suggestion up their sleeve. 😄

So tell me — how are YOU doing today? What's going on in your world? I'm all ears! 💙`,
    ],
    [
      /hello|hi\b|hey\b|greetings|good morning|good afternoon|good evening|good night/i,
      `Hello and welcome — so happy you're here! 🌟

I'm LifeSync Coach, your personal companion. I can help with wellness, habits, sleep, stress — but honestly, I also just love a good chat. Feel free to talk about anything!

Whether you need practical advice or just want to share something on your mind, I'm here for all of it.

What's on your mind today? I'm all ears! 😊`,
    ],
    [
      /weather|raining|sunny|cloudy|snow|hot outside|cold outside|forecast/i,
      `Ooh, weather chat — one of my favorites! ☀️🌧️

I don't have access to a live forecast (I'm a wellness coach, not a meteorologist 😄), but here's what I will say: whatever the weather, it's a great opportunity.

Sunny day? Perfect for a quick outdoor walk or some vitamin D. Rainy day? Ideal for a cozy indoor stretch, journaling, or a hot cup of tea and a good show.

What's the weather like where you are? I'll help you make the most of it! 🌈`,
    ],
    [
      /what.*eat|recipe|cook|hungry|meal idea|snack|lunch|dinner|breakfast|craving/i,
      `Ooh, let's talk food — this is always a fun topic! 🍳😄

If you're looking for something quick and nourishing, a classic go-to is scrambled eggs with veggies and toast — protein, fiber, and ready in under 10 minutes. For something heartier, a simple rice bowl with grilled chicken, avocado, and a drizzle of soy sauce hits the spot.

For snacks: a handful of mixed nuts with a banana is my all-time favorite combo — energy, healthy fats, and natural sweetness in one go.

What are you in the mood for — something quick, something filling, or a specific cuisine? I'll come up with ideas! 🥗`,
    ],
    [
      /movie|film|show|series|watch|netflix|binge|recommend.*watch|what.*watch/i,
      `Ooh, entertainment recommendations — now we're talking! 🎬🍿

If you're in the mood for something feel-good and uplifting, "Ted Lasso" is pure joy in TV form — short episodes, warm storytelling, and genuinely great life lessons. For movies, "The Secret Life of Walter Mitty" is a beautiful watch that leaves you feeling inspired.

Into thrillers? "Knives Out" is endlessly clever. Sci-fi? "Arrival" is stunning and thought-provoking.

What genre are you feeling right now — comedy, drama, thriller, documentary, or something else entirely? I'll narrow it down! 🎭`,
    ],
    [
      /music|song|playlist|listen|artist|band|album|spotify/i,
      `Music talk — absolutely love it! 🎵😊

For focus and deep work, lo-fi hip hop or instrumental jazz playlists are incredible — search "lo-fi beats" on any streaming app and you'll find hours of gold. For a mood boost, upbeat indie pop like Maggie Rogers or Hozier works wonders.

If you want something calm for winding down, Nils Frahm or Max Richter are pianists whose music feels like a warm blanket.

What kind of vibe are you going for? Working, chilling, working out, or just feeling good? I'll suggest something perfectly matched! 🎶`,
    ],
    [
      /joke|funny|make me laugh|entertain me|tell me something funny|humor/i,
      `Ha — I love this assignment! 😄 Here's one for you:

Why don't scientists trust atoms? Because they make up everything! 🧪

Okay, okay — here's another: I told my doctor I broke my arm in two places. He told me to stop going to those places. 😂

And because I can't help myself: Why did the scarecrow win an award? Because he was outstanding in his field! 🌾

Alright, your turn now! Tell me a joke — no judgment, I promise I'll laugh. Or if you want more, just say "another one" and I'll keep them coming! 😊`,
    ],
    [
      /bored|nothing to do|entertain|tell me something|random fact|fun fact|surprise me/i,
      `Oh, I've got you — boredom is my nemesis! 😄 Here's a fun fact to kick things off:

🐙 Octopuses have three hearts, blue blood, and can edit their own RNA — they're basically real-life aliens living in our oceans.

🍯 Honey never spoils — archaeologists found 3,000-year-old honey in Egyptian tombs that was still perfectly edible.

🌍 There are more trees on Earth than stars in the Milky Way. Earth has about 3 trillion trees; the Milky Way has around 100–400 billion stars.

Did any of those catch your attention? I have more! Or we could play 20 questions, chat about something on your mind, or I can suggest a fun activity. What sounds good? 🎉`,
    ],
    [
      /i'?m happy|feeling good|great day|amazing day|i'?m excited|so excited/i,
      `That's genuinely wonderful to hear — your good energy just brightened my day too! 🌟😄

Happy days deserve to be savored. What's got you feeling so great? A win at work, something fun happening, or just one of those good-for-no-reason kind of days?

Those spontaneous happy days are actually worth paying attention to — they often hint at what truly matters to you. What are you planning to do with all that great energy today? 🎉`,
    ],
    [
      /i'?m sad|feeling down|not great|having a bad day|rough day|low today|not okay/i,
      `Hey, I see you — and I'm really glad you said something. 💙

Bad days happen to everyone, and they don't mean anything is permanently wrong. Sometimes just naming how you feel ("I'm having a rough day") is genuinely the first step toward feeling a little better.

If you want, tell me what happened — I'm a great listener and zero judgment here. Or if you'd rather be distracted, I've got jokes, fun facts, and random interesting things to talk about.

Either way, I'm right here. What would feel most helpful right now? 🌿`,
    ],
    [
      /thank you|thanks|you'?re (great|awesome|amazing|helpful|the best)|you rock/i,
      `Aww, that honestly made my day — thank you so much! 😊🙏

It genuinely means a lot. I love being helpful, and knowing something landed well is the best feeling. You're pretty great yourself for taking the time to say that!

Is there anything else I can help you with today? Whether it's wellness advice, a random chat, or just company for a few minutes — I'm here for all of it. 💙`,
    ],
    [
      /what (time|day|date) is it|what'?s today|what day is|current time|what year/i,
      `Great question! Here's what I can tell you right now: 📅

It's currently: **${new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}**

The time in your browser is: **${new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })}**

Fun fact: the date and time together are actually a super useful wellness trigger — morning routines work best tied to specific times rather than vague intentions. Want to set up a time-based reminder for something today? 😊`,
    ],
  ];
  await new Promise((r) => setTimeout(r, 900 + Math.random() * 600));
  for (const [regex, reply] of responses) {
    if (regex.test(lower)) return reply;
  }
  return `Hey, I love that you're chatting with me — and I want to give you the best possible reply! 😊

I didn't quite catch what you're after, but that's totally fine — let me offer a few directions we could go:

💬 **Just want to chat?** Tell me about your day, how you're feeling, or something random on your mind.
💡 **Want advice?** Ask about sleep, stress, habits, exercise, nutrition, or productivity.
🎉 **Need a distraction?** Say "tell me a joke" or "surprise me" and I'll entertain you.
🍿 **Looking for recommendations?** Ask about movies, music, or what to eat.

There's genuinely no wrong topic here — I'm your friendly companion, not just a wellness bot. What sounds good to you? 💙`;
}

// ─── Session timeout warning modal ───────────────────────────────────────────
function TimeoutWarningModal({
  onDismiss,
  onLogout,
}: { onDismiss: () => void; onLogout: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div
        className="bg-card rounded-2xl shadow-elevated border border-border p-6 max-w-sm w-full mx-4 modal-scale-in"
        data-ocid="timeout-warning-modal"
      >
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
            <Zap className="w-5 h-5 text-accent" />
          </div>
          <h3
            className="font-display text-foreground tracking-tight"
            style={{
              fontWeight: "var(--font-label-weight)",
              lineHeight: "var(--font-heading-lh)",
            }}
          >
            Session Expiring Soon
          </h3>
        </div>
        <p className="text-sm text-muted-foreground mb-5">
          Your session will expire in{" "}
          <span className="font-semibold text-accent">5 minutes</span> due to
          inactivity. Would you like to continue?
        </p>
        <div className="flex gap-3">
          <Button
            className="flex-1 btn-primary border-0"
            onClick={onDismiss}
            data-ocid="timeout-dismiss-btn"
          >
            Continue Session
          </Button>
          <Button
            variant="ghost"
            className="flex-1 border border-border text-muted-foreground hover:bg-secondary"
            onClick={onLogout}
            data-ocid="timeout-logout-btn"
          >
            Logout Now
          </Button>
        </div>
      </div>
    </div>
  );
}

// ─── Typing indicator with pulsing dots ──────────────────────────────────────
function TypingDots() {
  return (
    <div className="flex gap-2.5 flex-row" data-ocid="chat-loading-indicator">
      <div className="w-7 h-7 rounded-full bg-secondary border border-border flex-shrink-0 flex items-center justify-center mt-0.5">
        <Bot className="w-3.5 h-3.5 text-primary" />
      </div>
      <div className="bg-card border border-border rounded-2xl rounded-tl-sm px-4 py-3 flex items-center gap-1.5">
        <span className="typing-dot" />
        <span className="typing-dot" style={{ animationDelay: "0.18s" }} />
        <span className="typing-dot" style={{ animationDelay: "0.36s" }} />
      </div>
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────
export default function AIAssistant() {
  const { getTodayLogs } = useHabits();
  const { tasks } = useTasks();
  const logout = useAuthStore((s) => s.logout);

  const [view, setView] = useState<"chat" | "wellness">("chat");
  const [suggestions, setSuggestions] = useState(INITIAL_SUGGESTIONS);
  const [activeTab, setActiveTab] = useState<TabValue>("workout");

  const [sessionId, setSessionId] = useState<string>("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [sessionStarted, setSessionStarted] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const [timeRemaining, setTimeRemaining] = useState<number | null>(null);
  const lastActivityRef = useRef<number>(Date.now());

  const [showTimeoutWarning, setShowTimeoutWarning] = useState(false);

  // Page mount fade
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  // Scroll reveal for suggestion cards
  const suggestionsRef = useScrollReveal<HTMLDivElement>(".reveal-on-scroll");
  // Scroll reveal for wellness stat cards
  const insightRef = useScrollReveal<HTMLDivElement>(".reveal-on-scroll");

  // Scroll to bottom on new messages
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  });

  const { resetActivity } = useSessionTimeout({
    onWarning: () => setShowTimeoutWarning(true),
    onExpired: () => {
      toast.error("Session expired due to inactivity.");
      logout();
    },
  });

  useEffect(() => {
    const SESSION_MS = 5400 * 1000;
    const timerInterval = setInterval(() => {
      const idleMs = Date.now() - lastActivityRef.current;
      const remaining = SESSION_MS - idleMs;
      if (remaining <= 10 * 60 * 1000) {
        setTimeRemaining(Math.max(0, Math.floor(remaining / 1000)));
      } else {
        setTimeRemaining(null);
      }
    }, 1000);
    return () => clearInterval(timerInterval);
  }, []);

  const handleUserActivity = useCallback(() => {
    lastActivityRef.current = Date.now();
    resetActivity();
    setTimeRemaining(null);
  }, [resetActivity]);

  useEffect(() => {
    const id = `session_${Date.now()}_${Math.random().toString(36).slice(2)}`;
    setSessionId(id);
    setSessionStarted(true);
  }, []);

  const handleSend = async () => {
    const text = inputValue.trim();
    if (!text || isLoading) return;

    handleUserActivity();
    const userMsg: ChatMessage = {
      id: `u_${Date.now()}`,
      role: "user",
      content: text,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    setIsLoading(true);

    try {
      const reply = await fakeSendMessage(sessionId, text);
      const assistantMsg: ChatMessage = {
        id: `a_${Date.now()}`,
        role: "assistant",
        content: reply,
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch {
      toast.error("Failed to get a response. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearSession = () => {
    const newId = `session_${Date.now()}_${Math.random().toString(36).slice(2)}`;
    setSessionId(newId);
    setMessages([]);
    toast.success("Conversation cleared.");
  };

  const todayLogs = getTodayLogs();
  const completedTasks = tasks.filter((t) => t.status === "Completed").length;
  const totalTasks = tasks.length;
  const taskRate =
    totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
  const exerciseLog = todayLogs.find((l) => l.habitType === "exercise");
  const sleepLog = todayLogs.find((l) => l.habitType === "sleep");
  const waterLog = todayLogs.find((l) => l.habitType === "water");
  const habitScore =
    (todayLogs.filter((l) => l.value >= l.goal).length / HABIT_GOALS.length) *
    50;
  const weeklyScore = Math.round(habitScore + taskRate * 0.5);

  const insights = [
    {
      icon: Dumbbell,
      label: "Exercise",
      value: `${exerciseLog?.value ?? 0}/${HABIT_GOALS.find((g) => g.type === "exercise")?.goal ?? 30} min`,
      ok: (exerciseLog?.value ?? 0) >= 30,
    },
    {
      icon: Heart,
      label: "Sleep",
      value: `${sleepLog?.value ?? 0}/${HABIT_GOALS.find((g) => g.type === "sleep")?.goal ?? 8} hrs`,
      ok: (sleepLog?.value ?? 0) >= 7,
    },
    {
      icon: Droplets,
      label: "Hydration",
      value: `${waterLog?.value ?? 0}/${HABIT_GOALS.find((g) => g.type === "water")?.goal ?? 8} glasses`,
      ok: (waterLog?.value ?? 0) >= 8,
    },
  ];

  const acknowledge = (id: string) => {
    setSuggestions((prev) =>
      prev.map((s) => (s.id === id ? { ...s, acknowledged: true } : s)),
    );
    toast.success("Suggestion acknowledged!");
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60)
      .toString()
      .padStart(2, "0");
    const s = (secs % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  // Delay indices for suggestion cards cycling 1-6
  const revealDelayClass = (idx: number) =>
    `reveal-delay-${(idx % 6) + 1}` as string;

  return (
    <div
      className="p-4 sm:p-6 space-y-6"
      style={{ opacity: mounted ? 1 : 0, transition: "opacity 0.4s ease-out" }}
      data-ocid="ai-assistant-page"
      onMouseMove={handleUserActivity}
      onKeyDown={handleUserActivity}
    >
      {showTimeoutWarning && (
        <TimeoutWarningModal
          onDismiss={() => {
            setShowTimeoutWarning(false);
            handleUserActivity();
          }}
          onLogout={() => {
            setShowTimeoutWarning(false);
            logout();
          }}
        />
      )}

      {/* Page header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1
            className="font-display text-2xl font-bold text-foreground tracking-tight"
            style={{ lineHeight: "var(--font-heading-lh)" }}
          >
            AI Assistant
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {view === "chat"
              ? "Chat about anything — wellness, life, or just fun conversation"
              : "Personalized suggestions based on your data"}
          </p>
        </div>
        <Button
          variant="ghost"
          size="sm"
          className="btn-ghost border border-border text-primary hover:bg-secondary text-xs gap-1.5"
          onClick={() => setView(view === "chat" ? "wellness" : "chat")}
          data-ocid="toggle-view-btn"
        >
          {view === "chat" ? (
            <>
              <LayoutDashboard className="w-3.5 h-3.5" /> Switch to Wellness
              Insights
            </>
          ) : (
            <>
              <MessageSquare className="w-3.5 h-3.5" /> Switch to AI Chat
            </>
          )}
        </Button>
      </div>

      {/* ── Chat View ── */}
      {view === "chat" && (
        <div
          className="flex flex-col bg-card rounded-2xl border border-border shadow-card overflow-hidden"
          style={{ minHeight: "520px", maxHeight: "680px" }}
        >
          {/* Chat header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-muted/30">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shadow-sm">
                <Bot className="w-4 h-4 text-primary-foreground" />
              </div>
              <div>
                <p
                  className="text-foreground"
                  style={{
                    fontSize: "var(--font-label-size)",
                    fontWeight: "var(--font-label-weight)",
                  }}
                >
                  LifeSync Coach
                </p>
                <p className="text-xs text-muted-foreground">
                  {sessionStarted ? (
                    <span className="flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block pulse-dot" />
                      Active session
                    </span>
                  ) : (
                    "Starting…"
                  )}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {timeRemaining !== null && (
                <span
                  className="text-xs px-2 py-1 rounded-full bg-accent/20 text-accent-foreground dark:text-accent font-mono font-medium border border-accent/30"
                  data-ocid="session-timer"
                >
                  ⏱ {formatTime(timeRemaining)}
                </span>
              )}
              <Button
                variant="ghost"
                size="sm"
                className="text-xs h-7 gap-1 text-muted-foreground hover:text-destructive hover:bg-destructive/10 border border-transparent hover:border-destructive/20"
                onClick={handleClearSession}
                data-ocid="clear-chat-btn"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Clear
              </Button>
            </div>
          </div>

          {/* Messages area */}
          <div
            className="flex-1 overflow-y-auto p-4 space-y-4"
            data-ocid="chat-messages-area"
          >
            {messages.length === 0 && !isLoading && (
              <div
                className="flex flex-col items-center justify-center h-full py-12 text-center"
                data-ocid="chat-empty-state"
              >
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4 float-idle">
                  <Bot className="w-8 h-8 text-primary/60" />
                </div>
                <p
                  className="text-foreground mb-1"
                  style={{ fontWeight: "var(--font-label-weight)" }}
                >
                  Start a conversation
                </p>
                <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
                  Ask about routines, habits, your progress — or just chat! Your
                  friendly AI companion is here for anything.
                </p>
                <div className="flex flex-wrap gap-2 mt-4 justify-center">
                  {[
                    "Improve my sleep",
                    "Build a morning routine",
                    "Tell me a joke 😄",
                    "What should I eat today?",
                    "Manage stress better",
                    "Surprise me!",
                  ].map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      className="text-xs px-3 py-1.5 rounded-full border border-primary/30 text-primary bg-primary/8 hover:bg-primary/15 transition-all duration-200 hover:scale-105"
                      onClick={() => setInputValue(prompt)}
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((msg, idx) => (
              <div
                key={msg.id}
                className={cn(
                  "flex gap-2.5 chat-msg-enter",
                  msg.role === "user" ? "flex-row-reverse" : "flex-row",
                )}
                data-ocid={`chat-message-${msg.role}-${idx}`}
              >
                {/* Avatar */}
                <div
                  className={cn(
                    "w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center text-white mt-0.5",
                    msg.role === "user"
                      ? "bg-primary"
                      : "bg-secondary border border-border",
                  )}
                >
                  {msg.role === "user" ? (
                    <User2 className="w-3.5 h-3.5" />
                  ) : (
                    <Bot className="w-3.5 h-3.5 text-primary" />
                  )}
                </div>

                {/* Bubble — user slides from right, AI from left */}
                <div
                  className={cn(
                    "max-w-[75%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
                    msg.role === "user"
                      ? "bg-gradient-to-br from-primary to-primary/80 text-primary-foreground rounded-tr-sm shadow-sm chat-bubble-user"
                      : "bg-card border-l-2 border-l-accent text-foreground border border-border rounded-tl-sm shadow-sm chat-bubble-ai",
                  )}
                >
                  {msg.content}
                </div>
              </div>
            ))}

            {/* Typing indicator with animated dots */}
            {isLoading && <TypingDots />}
            <div ref={chatEndRef} />
          </div>

          {/* Input area */}
          <div className="p-3 border-t border-border bg-card">
            <form
              className="flex gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
            >
              <input
                type="text"
                className="flex-1 rounded-xl border border-border bg-secondary/50 text-foreground placeholder:text-muted-foreground text-sm px-4 py-2.5 outline-none transition-all duration-150 input-glow"
                placeholder="Ask anything — wellness tips, small talk, jokes…"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
                disabled={isLoading}
                data-ocid="chat-input"
              />
              <Button
                type="submit"
                disabled={isLoading || !inputValue.trim()}
                className="btn-primary rounded-xl px-4 py-2.5 disabled:opacity-50 border-0"
                data-ocid="chat-send-btn"
              >
                {isLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
              </Button>
            </form>
            <p className="text-xs text-muted-foreground mt-1.5 text-center">
              AI companion · Wellness, small talk, jokes &amp; more · Session
              auto-expires after 1.5h of inactivity
            </p>
          </div>
        </div>
      )}

      {/* ── Wellness Insights View ── */}
      {view === "wellness" && (
        <>
          {/* Performance Score */}
          <div className="bg-card rounded-xl border border-border shadow-card section-gradient p-5 reveal-on-scroll scale-reveal in-view">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full border-2 border-primary/40 flex items-center justify-center bg-primary/10">
                  <span className="font-display text-xl font-bold text-primary">
                    {weeklyScore}
                  </span>
                </div>
                <div>
                  <p
                    className="text-foreground"
                    style={{ fontWeight: "var(--font-label-weight)" }}
                  >
                    Weekly Performance Score
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Based on habit consistency + task completion
                  </p>
                  <div className="flex gap-1.5 mt-1.5">
                    {weeklyScore >= 80 && (
                      <span className="badge-gradient text-xs">Excellent</span>
                    )}
                    {weeklyScore >= 60 && weeklyScore < 80 && (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-accent/20 text-accent-foreground dark:text-accent font-medium">
                        Good Progress
                      </span>
                    )}
                    {weeklyScore < 60 && (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary font-medium">
                        Keep Going!
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <div className="space-y-2 min-w-[180px]">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-muted-foreground">
                      Task Completion
                    </span>
                    <span className="font-medium text-foreground">
                      {taskRate}%
                    </span>
                  </div>
                  <Progress
                    value={taskRate}
                    className="h-1.5 bg-secondary [&>div]:bg-primary transition-all duration-500"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-muted-foreground">
                      Habit Goals Met
                    </span>
                    <span className="font-medium text-foreground">
                      {todayLogs.filter((l) => l.value >= l.goal).length}/
                      {HABIT_GOALS.length}
                    </span>
                  </div>
                  <Progress
                    value={
                      (todayLogs.filter((l) => l.value >= l.goal).length /
                        HABIT_GOALS.length) *
                      100
                    }
                    className="h-1.5 bg-secondary [&>div]:bg-emerald-400 transition-all duration-500"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Insight Cards — scale-reveal with stagger */}
          <div
            ref={insightRef}
            className="grid grid-cols-1 sm:grid-cols-3 gap-3 scroll-reveal-container"
          >
            {insights.map(({ icon: Icon, label, value, ok }, idx) => (
              <div
                key={label}
                className={cn(
                  "bg-card rounded-xl p-4 flex items-center gap-3 border shadow-card card-hover reveal-on-scroll scale-reveal",
                  `reveal-delay-${idx + 1}`,
                  ok
                    ? "border-emerald-200 dark:border-emerald-800/50"
                    : "border-accent/30",
                )}
              >
                <div
                  className={`p-2 rounded-lg ${ok ? "bg-emerald-100 dark:bg-emerald-900/30" : "bg-accent/15"}`}
                >
                  <Icon
                    className={`w-4 h-4 ${ok ? "text-emerald-600 dark:text-emerald-400" : "text-accent"}`}
                  />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">{label}</p>
                  <p
                    className="text-foreground"
                    style={{
                      fontSize: "var(--font-label-size)",
                      fontWeight: "var(--font-label-weight)",
                    }}
                  >
                    {value}
                  </p>
                </div>
                {ok ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 ml-auto" />
                ) : (
                  <Zap className="w-4 h-4 text-accent ml-auto" />
                )}
              </div>
            ))}
          </div>

          {/* Suggestion Tabs */}
          <div>
            <div className="flex gap-1 bg-card rounded-lg p-1 mb-4 overflow-x-auto border border-border shadow-card">
              {TABS.map(({ value, label }) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setActiveTab(value)}
                  className={cn(
                    "px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-all duration-200 hover:scale-105",
                    activeTab === value
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary",
                  )}
                  data-ocid={`ai-tab-${value}`}
                >
                  {label}
                </button>
              ))}
            </div>

            {(["workout", "routine", "wellness"] as const).includes(
              activeTab as "workout" | "routine" | "wellness",
            ) && (
              <div
                ref={suggestionsRef}
                className="space-y-3 scroll-reveal-container"
              >
                {suggestions
                  .filter((s) => s.category === activeTab)
                  .map((s, idx) => {
                    const Icon = s.icon;
                    return (
                      <div
                        key={s.id}
                        className={cn(
                          "bg-card rounded-xl p-4 flex items-start gap-3 border border-border shadow-card card-hover reveal-on-scroll roll-in",
                          revealDelayClass(idx),
                          s.acknowledged && "opacity-60",
                        )}
                        data-ocid={`suggestion-card-${s.id}`}
                      >
                        <div className="p-2 rounded-lg bg-primary/10 text-primary shrink-0 mt-0.5">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p
                            className="text-foreground"
                            style={{
                              fontSize: "var(--font-label-size)",
                              fontWeight: "var(--font-label-weight)",
                            }}
                          >
                            {s.title}
                          </p>
                          <p className="text-sm text-muted-foreground mt-0.5 leading-relaxed">
                            {s.description}
                          </p>
                        </div>
                        <Button
                          size="sm"
                          variant="ghost"
                          className={cn(
                            "shrink-0 border text-xs",
                            s.acknowledged
                              ? "border-emerald-200 text-emerald-600 bg-emerald-50 dark:border-emerald-800 dark:text-emerald-400 dark:bg-emerald-900/20"
                              : "border-primary/30 text-primary hover:bg-primary/10",
                          )}
                          onClick={() => !s.acknowledged && acknowledge(s.id)}
                          disabled={s.acknowledged}
                          data-ocid={`suggestion-apply-${s.id}`}
                        >
                          {s.acknowledged ? (
                            <>
                              <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
                              Applied
                            </>
                          ) : (
                            "Apply"
                          )}
                        </Button>
                      </div>
                    );
                  })}
              </div>
            )}

            {activeTab === "library" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {WORKOUTS.map((w, idx) => (
                  <div
                    key={w.name}
                    className="bg-card rounded-xl p-4 border border-border shadow-card card-hover stagger-item"
                    style={
                      {
                        "--stagger-delay": `${idx * 50}ms`,
                      } as React.CSSProperties
                    }
                    data-ocid={`workout-card-${idx + 1}`}
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-xl">{w.icon}</span>
                      <p
                        className="text-foreground"
                        style={{
                          fontSize: "var(--font-label-size)",
                          fontWeight: "var(--font-label-weight)",
                        }}
                      >
                        {w.name}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                        {w.duration}
                      </span>
                      <span
                        className={cn(
                          "text-xs px-2 py-0.5 rounded-full border",
                          INTENSITY_BADGE[w.intensity],
                        )}
                      >
                        {w.intensity}
                      </span>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="w-full text-xs h-7 btn-ghost border border-primary/30 text-primary hover:bg-primary/10"
                      onClick={() =>
                        toast.success(`${w.name} added to today's plan!`)
                      }
                      data-ocid={`start-workout-${w.name.toLowerCase().replace(" ", "-")}`}
                    >
                      <TrendingUp className="w-3.5 h-3.5 mr-1" />
                      Start Workout
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
