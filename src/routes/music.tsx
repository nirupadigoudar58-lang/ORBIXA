import { createFileRoute } from "@tanstack/react-router";
import { Play, Heart, Shuffle, Music as MusicIcon, Mic2, Radio } from "lucide-react";
import { MUSIC } from "@/data/mock";

export const Route = createFileRoute("/music")({
  head: () => ({
    meta: [
      { title: "Music · ORBIXA" },
      { name: "description", content: "Stream music, podcasts and live concerts on Orbixa Music." },
      { property: "og:title", content: "Music · ORBIXA" },
      { property: "og:description", content: "Music, podcasts, and live concerts." },
    ],
  }),
  component: Music,
});

function Music() {
  return (
    <div className="space-y-6">
      <header className="relative overflow-hidden rounded-3xl gradient-cosmic text-white p-6 md:p-10 shadow-glow-pink">
        <div className="absolute -right-16 -top-16 size-80 rounded-full bg-brand-pink/30 blur-3xl" />
        <div className="relative flex items-center gap-4">
          <div className="size-16 rounded-2xl bg-white/10 grid place-items-center"><MusicIcon className="size-8" /></div>
          <div>
            <div className="text-xs font-semibold uppercase opacity-80">Now playing</div>
            <h1 className="text-3xl md:text-4xl font-bold mt-1">Aegean Wind · Nova</h1>
            <p className="text-white/80 text-sm">From the playlist "Cinematic Mornings"</p>
          </div>
          <button className="ml-auto rounded-full bg-white text-brand-navy size-14 grid place-items-center shadow-glow-orange hover:scale-105 transition"><Play className="size-6 fill-current" /></button>
        </div>
      </header>

      <div className="grid md:grid-cols-3 gap-4">
        {[{i: MusicIcon, t: "Made for you"}, {i: Mic2, t: "Podcasts"}, {i: Radio, t: "Live concerts"}].map((s) => (
          <div key={s.t} className="rounded-2xl border bg-card p-5 shadow-soft hover:-translate-y-0.5 transition">
            <s.i className="size-5 text-brand-pink" />
            <div className="mt-2 font-semibold">{s.t}</div>
            <div className="text-xs text-muted-foreground">Curated daily by OrbixAI</div>
          </div>
        ))}
      </div>

      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xl font-semibold">Trending tracks</h2>
          <button className="text-xs inline-flex items-center gap-1 text-muted-foreground hover:text-foreground"><Shuffle className="size-3.5" /> Shuffle</button>
        </div>
        <div className="rounded-2xl border bg-card divide-y overflow-hidden">
          {MUSIC.map((m, i) => (
            <div key={m.title} className="flex items-center gap-3 p-3 hover:bg-muted">
              <span className="w-6 text-center text-sm text-muted-foreground">{i + 1}</span>
              <img src={m.img} alt="" className="size-12 rounded-lg object-cover" />
              <div className="min-w-0 flex-1">
                <div className="text-sm font-semibold truncate">{m.title}</div>
                <div className="text-xs text-muted-foreground">{m.artist}</div>
              </div>
              <span className="text-xs text-muted-foreground">{m.dur}</span>
              <button className="rounded-full p-2 hover:bg-background"><Heart className="size-4" /></button>
              <button className="rounded-full gradient-sunrise text-white size-9 grid place-items-center"><Play className="size-4 fill-current" /></button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
