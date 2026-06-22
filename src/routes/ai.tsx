import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/ui/PageHeader";
import { Sparkles, Send, BookOpen, Plane, Briefcase, Building2, GraduationCap, Lightbulb, Languages, Mail, FileText } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export const Route = createFileRoute("/ai")({
  ssr: false,
  head: () => ({ meta: [{ title: "OrbixAI · ORBIXA" }, { name: "description", content: "Your AI assistant for homework, travel, career and business inside ORBIXA." }] }),
  component: AIPage,
});

const SUGGESTIONS = [
  { icon: BookOpen, label: "Help me solve quadratic equations" },
  { icon: Plane, label: "Plan a 5-day trip to Bali under ₹60,000" },
  { icon: Briefcase, label: "Review my resume for a product role" },
  { icon: Building2, label: "Draft a pitch deck for my D2C brand" },
  { icon: Languages, label: "Translate 'Good morning, how are you?' to Japanese" },
  { icon: Mail, label: "Write a polite email asking for a deadline extension" },
  { icon: FileText, label: "Summarize the French Revolution in 5 bullets" },
];

type Msg = { role: "user" | "assistant"; content: string };

function AIPage() {
  const [messages, setMessages] = useState<Msg[]>([
    { role: "assistant", content: "Hi! I'm **OrbixAI** ✨ — your assistant for learning, writing, translating, planning and more. What would you like help with?" },
  ]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollerRef.current?.scrollTo({ top: scrollerRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, busy]);

  async function send(text?: string) {
    const content = (text ?? input).trim();
    if (!content || busy) return;
    setError(null);
    setInput("");
    const next: Msg[] = [...messages, { role: "user", content }];
    setMessages([...next, { role: "assistant", content: "" }]);
    setBusy(true);
    try {
      const r = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });
      if (!r.ok || !r.body) {
        const t = await r.text().catch(() => "");
        if (r.status === 429) throw new Error("Too many requests. Wait a moment and try again.");
        if (r.status === 402) throw new Error("AI credits exhausted. Please add credits in your workspace.");
        throw new Error(t || `AI request failed (${r.status})`);
      }
      const reader = r.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let assistant = "";
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";
        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed.startsWith("data:")) continue;
          const data = trimmed.slice(5).trim();
          if (data === "[DONE]") continue;
          try {
            const json = JSON.parse(data);
            const delta = json?.choices?.[0]?.delta?.content;
            if (delta) {
              assistant += delta;
              setMessages((prev) => {
                const copy = prev.slice();
                copy[copy.length - 1] = { role: "assistant", content: assistant };
                return copy;
              });
            }
          } catch { /* ignore parse blips */ }
        }
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
      setMessages((prev) => prev.slice(0, -1));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Always-on Assistant" title="OrbixAI" description="Ask anything. Homework, translations, emails, trip planning — powered by Lovable AI." tone="gradient-cosmic"
        actions={<div className="flex items-center gap-2 rounded-full bg-white/20 backdrop-blur px-4 py-2 text-sm font-semibold"><Sparkles className="size-4" /> Gemini Flash</div>} />

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-6">
        <section className="rounded-2xl border bg-card flex flex-col h-[60vh]">
          <div ref={scrollerRef} className="flex-1 overflow-y-auto p-5 space-y-4">
            {messages.map((m, i) => (
              <div key={i} className={`flex gap-3 ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                {m.role === "assistant" && <div className="grid place-items-center size-8 rounded-full gradient-cosmic text-white shrink-0"><Sparkles className="size-4" /></div>}
                <div className={`max-w-xl rounded-2xl px-4 py-3 text-sm whitespace-pre-wrap ${m.role === "user" ? "gradient-sunrise text-white rounded-br-sm" : "bg-muted rounded-bl-sm"}`}>
                  {m.content || (busy ? <span className="inline-flex gap-1"><span className="size-1.5 rounded-full bg-current animate-bounce" /><span className="size-1.5 rounded-full bg-current animate-bounce [animation-delay:120ms]" /><span className="size-1.5 rounded-full bg-current animate-bounce [animation-delay:240ms]" /></span> : null)}
                </div>
              </div>
            ))}
            {error && <div className="text-sm text-destructive">{error}</div>}
          </div>
          <form className="p-3 border-t flex items-center gap-2" onSubmit={(e) => { e.preventDefault(); send(); }}>
            <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask OrbixAI anything…" className="flex-1 rounded-full bg-muted px-4 py-3 text-sm outline-none" />
            <button type="submit" disabled={busy || !input.trim()} className="rounded-full gradient-sunrise p-3 text-white shadow-glow-orange disabled:opacity-60"><Send className="size-4" /></button>
          </form>
        </section>

        <aside className="space-y-4">
          <div className="glass rounded-2xl p-4">
            <h3 className="text-sm font-semibold flex items-center gap-2"><Lightbulb className="size-4 text-brand-orange" /> Try asking</h3>
            <div className="mt-3 space-y-2">
              {SUGGESTIONS.map((s) => (
                <button key={s.label} onClick={() => send(s.label)} disabled={busy} className="w-full flex items-center gap-2 rounded-lg border p-3 text-left text-sm hover:bg-muted disabled:opacity-60">
                  <s.icon className="size-4 text-brand-pink shrink-0" /> {s.label}
                </button>
              ))}
            </div>
          </div>
          <div className="rounded-2xl gradient-vital text-white p-5">
            <GraduationCap className="size-6" />
            <div className="mt-2 font-semibold">Study Mode</div>
            <div className="text-sm text-white/95">Step-by-step solutions across 28 subjects — free for students.</div>
          </div>
        </aside>
      </div>
    </div>
  );
}
