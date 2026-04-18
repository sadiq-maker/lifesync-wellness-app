import { useNavigate, useRouterState } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";
import { useCallback, useRef, useState } from "react";

interface Ripple {
  id: number;
  x: number;
  y: number;
}

export function ChatFAB() {
  const navigate = useNavigate();
  const routerState = useRouterState();
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const rippleIdRef = useRef(0);

  const isOnAI = routerState.location.pathname === "/ai-assistant";

  const handleClick = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      // Compute ripple origin relative to button
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const id = ++rippleIdRef.current;

      setRipples((prev) => [...prev, { id, x, y }]);
      setTimeout(
        () => setRipples((prev) => prev.filter((r) => r.id !== id)),
        600,
      );

      if (!isOnAI) {
        navigate({ to: "/ai-assistant" });
      } else {
        // Already on AI page — scroll chatbot into view
        const chatEl = document.getElementById("chat-section");
        if (chatEl) {
          chatEl.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      }
    },
    [isOnAI, navigate],
  );

  return (
    <div
      className="chat-fab-container"
      data-ocid="chat_fab.button"
      aria-label="Chat with AI Assistant"
    >
      {/* Tooltip */}
      <div className="chat-fab-tooltip" role="tooltip">
        Chat with AI
      </div>

      {/* Pulse ring */}
      <span className="chat-fab-pulse" aria-hidden="true" />

      {/* FAB button */}
      <button
        onClick={handleClick}
        className="chat-fab"
        aria-label="Open AI Assistant chat"
        type="button"
      >
        {/* Ripple effects */}
        {ripples.map((r) => (
          <span
            key={r.id}
            className="chat-fab-ripple"
            style={{ left: r.x, top: r.y }}
            aria-hidden="true"
          />
        ))}

        <MessageCircle className="w-6 h-6 relative z-10" aria-hidden="true" />
      </button>

      {/* Notification dot */}
      <span className="chat-fab-dot" aria-label="New messages available" />
    </div>
  );
}
