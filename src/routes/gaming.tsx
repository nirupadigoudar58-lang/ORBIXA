import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/ui/PageHeader";
import { GAMES, AVATARS } from "@/data/mock";
import { Play, Trophy, Gamepad2, Users } from "lucide-react";

export const Route = createFileRoute("/gaming")({
  head: () => ({ meta: [{ title: "Gaming · ORBIXA" }, { name: "description", content: "Trending games, multiplayer arenas, esports tournaments and rewards." }] }),
  component: GamingPage,
});

const RANKINGS = [
  { rank: 1, name: "kai_esports", points: 24_820, avatar: AVATARS[6] },
  { rank: 2, name: "nova.beats", points: 22_140, avatar: AVATARS[7] },
  { rank: 3, name: "maya_codes", points: 19_900, avatar: AVATARS[2] },
  { rank: 4, name: "arjun.m", points: 18_410, avatar: AVATARS[3] },
  { rank: 5, name: "you", points: 17_220, avatar: AVATARS[0] },
];

function GamingPage() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="ORBIXA Gaming" title="Play. Compete. Earn." description="From casual quick-plays to global tournaments — your universe of games."
        tone="gradient-cosmic"
        actions={<button className="inline-flex items-center gap-2 rounded-full bg-white text-brand-navy px-5 py-2.5 text-sm font-semibold"><Trophy className="size-4" /> Join Tournament</button>} />

      <section>
        <h2 className="text-lg font-semibold mb-3">Trending Games</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {GAMES.map((g) => (
            <article key={g.name} className="rounded-2xl overflow-hidden border bg-card group shadow-soft">
              <div className="relative">
                <img src={g.img} alt={g.name} className="w-full aspect-[3/4] object-cover group-hover:scale-105 transition" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute bottom-2 left-2 right-2 text-white">
                  <div className="text-sm font-semibold truncate">{g.name}</div>
                  <div className="text-[10px] opacity-80 flex items-center gap-1"><Users className="size-3" /> {g.players}</div>
                </div>
                <button className="absolute top-2 right-2 grid place-items-center size-9 rounded-full gradient-sunrise text-white shadow-glow-orange">
                  <Play className="size-4 fill-current" />
                </button>
              </div>
              <div className="px-3 py-2 text-[11px] uppercase tracking-wider text-muted-foreground">{g.genre}</div>
            </article>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="rounded-2xl gradient-flame text-white p-6 shadow-glow-orange">
          <Gamepad2 className="size-8" />
          <h3 className="mt-2 text-xl font-bold">Orbit Royale World Cup</h3>
          <p className="text-sm text-white/85">Prize pool ₹2 Crore · 32 teams · Finals in Mumbai</p>
          <div className="mt-4 flex gap-2">
            <button className="rounded-full bg-white text-brand-navy px-4 py-2 text-sm font-semibold">Register</button>
            <button className="rounded-full bg-white/15 border border-white/30 px-4 py-2 text-sm">Watch trailer</button>
          </div>
        </section>

        <section className="rounded-2xl border bg-card p-5">
          <h3 className="font-semibold flex items-center gap-2 mb-3"><Trophy className="size-4 text-brand-orange" /> Top Players · Orbit Royale</h3>
          <ul className="space-y-2">
            {RANKINGS.map((r) => (
              <li key={r.name} className="flex items-center gap-3 rounded-lg p-2 hover:bg-muted">
                <span className="grid place-items-center size-7 rounded-full bg-muted text-xs font-bold">#{r.rank}</span>
                <img src={r.avatar} alt="" className="size-9 rounded-full object-cover" />
                <span className="flex-1 text-sm font-semibold">{r.name}</span>
                <span className="text-sm text-brand-orange font-semibold">{r.points.toLocaleString()} pts</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
