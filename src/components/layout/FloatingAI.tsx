import { Link, useRouterState } from "@tanstack/react-router";
import { Sparkles, Mic } from "lucide-react";

export function FloatingAI() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  if (pathname === "/ai") return null;
  return (
    <div className="fixed bottom-20 right-4 lg:bottom-6 lg:right-6 z-40 flex items-center gap-2 animate-fade-in">
      <button
        aria-label="Voice — Hey ORBIXA"
        className="hidden sm:inline-flex size-12 items-center justify-center rounded-full glass hover:scale-105 transition shadow-soft"
      >
        <Mic className="size-5 text-brand-pink" />
      </button>
      <Link
        to="/ai"
        aria-label="Ask ORBIXA AI"
        className="group inline-flex items-center gap-2 rounded-full gradient-sunrise text-white px-4 h-12 shadow-glow-orange hover:scale-105 transition font-semibold text-sm"
      >
        <Sparkles className="size-5 animate-orbit-pulse" />
        <span className="hidden sm:inline">Ask ORBIXA AI</span>
      </Link>
    </div>
  );
}
