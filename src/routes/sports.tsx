import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/ui/PageHeader";
import { LIVE_MATCHES } from "@/data/mock";
import { Play, Crown, Calendar, BarChart3 } from "lucide-react";

export const Route = createFileRoute("/sports")({
  head: () => ({ meta: [{ title: "Live Sports · ORBIXA" }, { name: "description", content: "Live cricket, football, tennis and more. 1 hour free streaming, then Premium." }] }),
  component: SportsPage,
});

const SPORTS = ["All","Cricket","Football","Tennis","Basketball","F1","Olympics","Esports"];

const SCHEDULE = [
  { time: "Today · 7:30 PM", title: "RCB vs KKR · IPL", venue: "M. Chinnaswamy" },
  { time: "Tomorrow · 11:00 PM", title: "Man City vs Liverpool", venue: "Etihad" },
  { time: "Sat · 6:00 PM", title: "Sinner vs Alcaraz · ATP Final", venue: "O2 Arena" },
  { time: "Sun · 9:00 PM", title: "F1 Monaco GP", venue: "Circuit de Monaco" },
];

function SportsPage() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="ORBIXA Sports" title="Live & on-demand sports" description="Multi-cam streams, live stats, replays and fantasy — all in one place."
        tone="gradient-flame"
        actions={<button className="inline-flex items-center gap-2 rounded-full bg-white text-brand-navy px-5 py-2.5 text-sm font-semibold"><Crown className="size-4" /> 1h Free · Go Premium</button>} />

      <div className="flex gap-2 overflow-x-auto scrollbar-none">
        {SPORTS.map((s, i) => (
          <button key={s} className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-medium border ${i === 0 ? "gradient-sunrise text-white border-transparent" : "hover:bg-muted"}`}>{s}</button>
        ))}
      </div>

      <section>
        <h2 className="text-lg font-semibold mb-3 flex items-center gap-2"><span className="size-2 rounded-full bg-brand-red animate-orbit-pulse" /> Live Now</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {LIVE_MATCHES.map((m) => (
            <article key={m.title} className="rounded-2xl overflow-hidden border bg-card shadow-soft group">
              <div className="relative">
                <img src={m.img} alt="" className="w-full h-44 object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                {m.live ? (
                  <span className="absolute top-3 left-3 rounded-full bg-brand-red text-white text-[11px] px-2 py-1 font-semibold">● LIVE · {m.viewers}</span>
                ) : (
                  <span className="absolute top-3 left-3 rounded-full bg-black/60 text-white text-[11px] px-2 py-1">Replay</span>
                )}
                <button className="absolute inset-0 grid place-items-center opacity-0 group-hover:opacity-100 transition text-white">
                  <Play className="size-14 fill-current" />
                </button>
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <div className="text-[11px] uppercase tracking-wider opacity-80">{m.sport}</div>
                  <div className="font-semibold leading-tight">{m.title}</div>
                </div>
              </div>
              <div className="p-4 flex items-center justify-between">
                <span className="text-sm font-semibold">{m.score}</span>
                <button className="text-xs font-semibold text-brand-orange inline-flex items-center gap-1"><BarChart3 className="size-3.5" /> Stats</button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border bg-card p-5">
        <h3 className="font-semibold flex items-center gap-2 mb-3"><Calendar className="size-4" /> Upcoming</h3>
        <ul className="divide-y">
          {SCHEDULE.map((s) => (
            <li key={s.title} className="flex items-center gap-4 py-3">
              <div className="text-xs text-brand-orange font-semibold w-32 shrink-0">{s.time}</div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold truncate">{s.title}</div>
                <div className="text-xs text-muted-foreground">{s.venue}</div>
              </div>
              <button className="rounded-full border px-3 py-1.5 text-xs font-semibold hover:bg-muted">Remind me</button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
