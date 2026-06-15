import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/ui/PageHeader";
import { Sparkles, Send, BookOpen, Plane, Briefcase, Building2, GraduationCap, Lightbulb } from "lucide-react";

export const Route = createFileRoute("/ai")({
  head: () => ({ meta: [{ title: "OrbixAI · ORBIXA" }, { name: "description", content: "Your AI assistant for homework, travel, career and business inside ORBIXA." }] }),
  component: AIPage,
});

const SUGGESTIONS = [
  { icon: BookOpen, label: "Help me solve quadratic equations" },
  { icon: Plane, label: "Plan a 5-day trip to Bali under ₹60,000" },
  { icon: Briefcase, label: "Review my resume for a product role" },
  { icon: Building2, label: "Draft a pitch deck for my D2C brand" },
];

const CONVO = [
  { from: "ai", text: "Hi! I'm OrbixAI ✨ — your assistant across learning, travel, career and business. What's on your mind?" },
  { from: "me", text: "Plan a weekend in Goa for two on a budget." },
  { from: "ai", text: "Got it! Here's a 2-night plan: Day 1 — Anjuna sunset + Curlies. Day 2 — Fontainhas walk + Vinayak fish thali. Stay at Stone Wood (≈₹4,200/night). Total: ₹18,400 incl. flights. Want me to book it?" },
];

function AIPage() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Always-on Assistant" title="OrbixAI" description="Ask anything. Get homework help, plan trips, build businesses — all powered by ORBIXA." tone="gradient-cosmic"
        actions={<div className="flex items-center gap-2 rounded-full bg-white/20 backdrop-blur px-4 py-2 text-sm font-semibold"><Sparkles className="size-4" /> Pro Model</div>} />

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-6">
        <section className="rounded-2xl border bg-card flex flex-col h-[60vh]">
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {CONVO.map((m, i) => (
              <div key={i} className={`flex gap-3 ${m.from === "me" ? "justify-end" : "justify-start"}`}>
                {m.from === "ai" && <div className="grid place-items-center size-8 rounded-full gradient-cosmic text-white shrink-0"><Sparkles className="size-4" /></div>}
                <div className={`max-w-xl rounded-2xl px-4 py-3 text-sm ${m.from === "me" ? "gradient-sunrise text-white rounded-br-sm" : "bg-muted rounded-bl-sm"}`}>
                  {m.text}
                </div>
              </div>
            ))}
          </div>
          <div className="p-3 border-t flex items-center gap-2">
            <input placeholder="Ask OrbixAI anything…" className="flex-1 rounded-full bg-muted px-4 py-3 text-sm outline-none" />
            <button className="rounded-full gradient-sunrise p-3 text-white shadow-glow-orange"><Send className="size-4" /></button>
          </div>
        </section>

        <aside className="space-y-4">
          <div className="glass rounded-2xl p-4">
            <h3 className="text-sm font-semibold flex items-center gap-2"><Lightbulb className="size-4 text-brand-orange" /> Try asking</h3>
            <div className="mt-3 space-y-2">
              {SUGGESTIONS.map((s) => (
                <button key={s.label} className="w-full flex items-center gap-2 rounded-lg border p-3 text-left text-sm hover:bg-muted">
                  <s.icon className="size-4 text-brand-pink" /> {s.label}
                </button>
              ))}
            </div>
          </div>
          <div className="rounded-2xl gradient-vital text-white p-5">
            <GraduationCap className="size-6" />
            <div className="mt-2 font-semibold">Study Mode</div>
            <div className="text-sm text-white/95">Step-by-step solutions across 28 subjects, free for students.</div>
          </div>
        </aside>
      </div>
    </div>
  );
}
