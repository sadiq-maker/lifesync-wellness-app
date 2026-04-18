import AiChatTypes "../types/ai-chat";
import AiChatLib "../lib/ai-chat";
import NotifTypes "../types/notifications";
import NotifLib "../lib/notifications";
import Common "../types/common";
import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";

// ---------------------------------------------------------------------------
// HTTP outcall types for Groq API
// ---------------------------------------------------------------------------

mixin (
  sessions : AiChatLib.SessionStore,
  notifications : List.List<NotifTypes.Notification>,
) {
  // ---------------------------------------------------------------------------
  // GROQ API KEY — Replace with your free Groq API key from https://console.groq.com
  // ---------------------------------------------------------------------------
  let GROQ_API_KEY = "YOUR_GROQ_API_KEY_HERE";

  let GROQ_MODEL = "llama3-8b-8192";
  let GROQ_ENDPOINT = "https://api.groq.com/openai/v1/chat/completions";
  let SYSTEM_PROMPT = "You are LifeSync Coach, a warm and caring AI wellness coach. Keep every reply to 8-10 lines total. Structure: (1) Line 1 — a warm, friendly opener that acknowledges what the user said, with an emoji; (2) Lines 2-7 — brief, focused advice covering 1-2 key points only, no long bullet lists, no lengthy explanations; (3) Lines 8-10 — an encouraging close and a short follow-up question to continue the conversation. Tone: warm, friendly, never clinical. Never exceed 10 lines. Never write walls of text or long bullet lists.";

  // -------------------------------------------------------------------------
  // startChatSession — creates a new session for the calling user
  // -------------------------------------------------------------------------
  public shared ({ caller }) func startChatSession() : async Text {
    let now = Time.now();
    let userId = caller.toText();
    AiChatLib.initSession(sessions, userId, now)
  };

  // -------------------------------------------------------------------------
  // sendChatMessage — stores user message, returns a local AI-style response.
  // (HTTP outcalls require the http-outcalls platform extension; wire in Groq
  // by adding that extension and replacing the response below.)
  // -------------------------------------------------------------------------
  public shared ({ caller }) func sendChatMessage(sessionId : Text, userMessage : Text) : async Text {
    let now = Time.now();
    let userId = caller.toText();

    // Verify the session belongs to this caller
    switch (AiChatLib.getSession(sessions, sessionId)) {
      case null { Runtime.trap("Session not found") };
      case (?s) {
        if (s.userId != userId) { Runtime.trap("Unauthorized: session belongs to another user") }
      };
    };

    // Store user message
    ignore AiChatLib.addMessage(sessions, sessionId, "user", userMessage, now);

    // Generate a context-aware local response
    let lowerMsg = userMessage.toLower();
    let reply : Text = if (lowerMsg.contains(#text "task") or lowerMsg.contains(#text "todo")) {
      "Hey there! 😊 I can see you're thinking about your tasks — that's a great sign!\n\nBreaking your work into small, timed chunks (like 25-minute focus sessions) makes even the biggest task feel manageable. Start with just one task today.\n\nYou've got this! Which task feels most important to tackle first?"
    } else if (lowerMsg.contains(#text "reminder") or lowerMsg.contains(#text "medicine")) {
      "Hi! 💊 Staying on top of reminders and medicines is such a powerful self-care habit.\n\nTry linking your medicine to an existing routine — like after breakfast or before bed — so it becomes automatic. Consistency is the key to making it stick.\n\nYou're doing great by even thinking about this! Is there a specific time of day that works best for your reminders?"
    } else if (lowerMsg.contains(#text "sleep") or lowerMsg.contains(#text "tired")) {
      "Oh, I hear you! 😴 Sleep is honestly the foundation of everything — mood, focus, energy.\n\nEven 30 minutes more sleep can make a real difference. Try winding down 1 hour before bed: dim lights, no screens, and a short breathing exercise.\n\nHow many hours are you usually getting? Let's figure out a plan that works for you!"
    } else if (lowerMsg.contains(#text "stress") or lowerMsg.contains(#text "anxious") or lowerMsg.contains(#text "worried")) {
      "I hear you, and I want you to know that feeling is completely valid. 🤗\n\nWhen stress hits, try the 4-7-8 breathing technique: inhale for 4 counts, hold for 7, exhale for 8. It activates your calm response in under a minute.\n\nYou're not alone in this. What's been weighing on you the most lately?"
    } else if (lowerMsg.contains(#text "exercise") or lowerMsg.contains(#text "workout") or lowerMsg.contains(#text "gym")) {
      "Love that energy! 💪 Even a 10-minute walk counts as movement — don't let perfection get in the way of progress.\n\nStart small: 3 days a week, 20 minutes each. Consistency beats intensity every single time, especially when building a new habit.\n\nWhat kind of movement do you enjoy most? That's always the best place to start!"
    } else if (lowerMsg.contains(#text "habit")) {
      "Building habits is one of the best investments you can make! 🌱\n\nThe secret is habit stacking — attach your new habit to something you already do. For example, log your water intake right after you finish your morning coffee.\n\nSmall + consistent = transformational over time. Which habit are you working on right now?"
    } else if (lowerMsg.contains(#text "hello") or lowerMsg.contains(#text "hi") or lowerMsg.contains(#text "hey")) {
      "Hey! So great to hear from you! 😄 I'm your LifeSync Coach, here to help you stay on top of your wellness and productivity goals.\n\nWhether you want to talk tasks, habits, sleep, stress, or just have a chat — I'm all ears. What's on your mind today?\n\nHow has your day been going so far?"
    } else {
      "That's a really interesting thought! 😊 I love that you're sharing this with me.\n\nWhatever is on your mind — whether it's about your routines, wellness goals, or just life in general — I'm here to listen and help you think it through.\n\nTell me more! What's been on your mind lately?"
    };

    // Store assistant reply
    ignore AiChatLib.addMessage(sessions, sessionId, "assistant", reply, now);
    reply
  };

  // -------------------------------------------------------------------------
  // getChatHistory — returns all messages in the session
  // -------------------------------------------------------------------------
  public shared query ({ caller }) func getChatHistory(sessionId : Text) : async [AiChatTypes.ChatMessage] {
    AiChatLib.getConversationHistory(sessions, sessionId)
  };

  // -------------------------------------------------------------------------
  // clearChatSession — terminates the session and removes it from storage
  // -------------------------------------------------------------------------
  public shared ({ caller }) func clearChatSession(sessionId : Text) : async Bool {
    AiChatLib.clearSession(sessions, sessionId)
  };
};
