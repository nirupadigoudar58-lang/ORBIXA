import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/ui/PageHeader";
import { CHATS } from "@/data/mock";
import { Search, Phone, Video, Send, Smile, Paperclip, Mic, CheckCheck } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/chat")({
  head: () => ({ meta: [{ title: "Friend Chat · ORBIXA" }, { name: "description", content: "Direct messages, group chats and calls in ORBIXA." }] }),
  component: ChatPage,
});

const MESSAGES = [
  { from: "them", text: "Hey! Are we still on for 8?", time: "7:42 PM" },
  { from: "me", text: "Absolutely 🎉 Booked the rooftop spot.", time: "7:43 PM" },
  { from: "them", text: "Perfect. Sending you the location.", time: "7:43 PM" },
  { from: "me", text: "Got it. See you soon ✨", time: "7:44 PM" },
];

function ChatPage() {
  const [active, setActive] = useState(0);
  const chat = CHATS[active];
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Messaging" title="Friend Chat" description="DMs, groups, voice notes and video calls — encrypted across ORBIXA." tone="gradient-vital" />
      <div className="grid grid-cols-1 md:grid-cols-[320px_1fr] gap-4 h-[68vh] rounded-2xl border bg-card overflow-hidden">
        <aside className="border-r flex flex-col">
          <div className="p-3 border-b">
            <div className="flex items-center gap-2 rounded-full bg-muted px-3 py-2 text-sm">
              <Search className="size-4 text-muted-foreground" />
              <input placeholder="Search chats…" className="flex-1 bg-transparent outline-none" />
            </div>
          </div>
          <ul className="flex-1 overflow-y-auto">
            {CHATS.map((c, i) => (
              <li key={c.name}>
                <button onClick={() => setActive(i)} className={`w-full flex items-center gap-3 p-3 hover:bg-muted text-left ${i === active ? "bg-muted" : ""}`}>
                  <div className="relative">
                    <img src={c.avatar} alt="" className="size-11 rounded-full object-cover" />
                    {c.online && <span className="absolute bottom-0 right-0 size-3 rounded-full bg-brand-green ring-2 ring-card" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between">
                      <span className="text-sm font-semibold truncate">{c.name}</span>
                      <span className="text-[10px] text-muted-foreground">{c.time}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-xs text-muted-foreground truncate">{c.last}</span>
                      {c.unread > 0 && <span className="ml-2 rounded-full gradient-sunrise text-white text-[10px] px-1.5 py-0.5 font-semibold">{c.unread}</span>}
                    </div>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </aside>
        <section className="flex flex-col">
          <header className="flex items-center gap-3 p-4 border-b">
            <img src={chat.avatar} alt="" className="size-10 rounded-full object-cover" />
            <div className="flex-1">
              <div className="text-sm font-semibold">{chat.name}</div>
              <div className="text-xs text-brand-green">{chat.online ? "Online · typing…" : "Last seen recently"}</div>
            </div>
            <button className="rounded-full p-2 hover:bg-muted"><Phone className="size-4" /></button>
            <button className="rounded-full p-2 hover:bg-muted"><Video className="size-4" /></button>
          </header>
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-muted/30">
            {MESSAGES.map((m, i) => (
              <div key={i} className={`flex ${m.from === "me" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-xs md:max-w-md rounded-2xl px-4 py-2 text-sm shadow-soft ${m.from === "me" ? "gradient-sunrise text-white rounded-br-sm" : "bg-card rounded-bl-sm"}`}>
                  <div>{m.text}</div>
                  <div className={`mt-1 flex items-center gap-1 text-[10px] ${m.from === "me" ? "text-white/80 justify-end" : "text-muted-foreground"}`}>
                    {m.time} {m.from === "me" && <CheckCheck className="size-3" />}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <footer className="p-3 border-t flex items-center gap-2">
            <button className="rounded-full p-2 hover:bg-muted"><Smile className="size-4" /></button>
            <button className="rounded-full p-2 hover:bg-muted"><Paperclip className="size-4" /></button>
            <input placeholder="Message" className="flex-1 rounded-full bg-muted px-4 py-2 text-sm outline-none" />
            <button className="rounded-full p-2 hover:bg-muted"><Mic className="size-4" /></button>
            <button className="rounded-full gradient-sunrise p-2.5 text-white shadow-glow-orange"><Send className="size-4" /></button>
          </footer>
        </section>
      </div>
    </div>
  );
}
