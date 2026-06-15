import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/ui/PageHeader";
import { MOVIE_ROWS } from "@/data/mock";
import { Play, Info, Star, Crown } from "lucide-react";

export const Route = createFileRoute("/movies")({
  head: () => ({ meta: [{ title: "Movies & Series · ORBIXA" }, { name: "description", content: "Stream blockbusters, originals and series on ORBIXA. 1 hour free, then go Premium." }] }),
  component: MoviesPage,
});

const GENRES = ["For You","Trending","Action","Comedy","Sci-Fi","Drama","Romance","International"];

function MoviesPage() {
  const hero = MOVIE_ROWS[1].items[0];
  return (
    <div className="space-y-8">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl h-[58vh] min-h-[380px]">
        <img src={hero.img.replace("w=600&h=900","w=1600&h=900")} alt="" className="absolute inset-0 size-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/20" />
        <div className="relative h-full flex flex-col justify-end p-6 md:p-10 text-white max-w-3xl">
          <span className="inline-flex w-fit items-center gap-1 rounded-full bg-brand-red px-3 py-1 text-[11px] font-semibold uppercase">ORBIXA Original</span>
          <h1 className="mt-3 text-3xl md:text-5xl font-bold">{hero.name}</h1>
          <div className="mt-2 flex items-center gap-3 text-sm text-white/95">
            <span className="inline-flex items-center gap-1"><Star className="size-4 fill-brand-orange text-brand-orange" /> {hero.rating}</span>
            <span>2026 · {hero.dur}</span>
            <span>U/A 16+</span>
          </div>
          <p className="mt-3 text-sm md:text-base max-w-xl text-white/95">A rogue archaeologist uncovers a relic that bends time itself — and the empire that wants it back.</p>
          <div className="mt-5 flex gap-3">
            <button className="inline-flex items-center gap-2 rounded-full bg-white text-brand-navy px-5 py-2.5 text-sm font-semibold"><Play className="size-4 fill-current" /> Play</button>
            <button className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur px-5 py-2.5 text-sm font-semibold border border-white/20"><Info className="size-4" /> More Info</button>
          </div>
        </div>
      </section>

      <PageHeader eyebrow="ORBIXA Premium" title="Watch 1 hour free. Upgrade for unlimited." description="Stream every movie, original series and live event — ad-free."
        tone="gradient-flame"
        actions={<button className="inline-flex items-center gap-2 rounded-full bg-white text-brand-navy px-5 py-2.5 text-sm font-semibold"><Crown className="size-4" /> Go Premium</button>} />

      <div className="flex gap-2 overflow-x-auto scrollbar-none">
        {GENRES.map((g, i) => (
          <button key={g} className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-medium border ${i === 0 ? "gradient-flame text-white border-transparent" : "hover:bg-muted"}`}>{g}</button>
        ))}
      </div>

      {MOVIE_ROWS.map((row) => (
        <section key={row.title}>
          <h2 className="text-lg font-semibold mb-3">{row.title}</h2>
          <div className="flex gap-3 overflow-x-auto scrollbar-none pb-2">
            {row.items.concat(row.items).map((m, i) => (
              <button key={i} className="shrink-0 w-40 md:w-48 group">
                <div className="relative rounded-xl overflow-hidden">
                  <img src={m.img} alt={m.name} className="w-full aspect-[2/3] object-cover group-hover:scale-105 transition" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition" />
                  <div className="absolute bottom-2 left-2 right-2 text-white text-xs opacity-0 group-hover:opacity-100 transition">
                    <div className="flex items-center gap-1"><Star className="size-3 fill-brand-orange text-brand-orange" /> {m.rating} · {m.dur}</div>
                  </div>
                </div>
                <div className="mt-2 text-sm font-medium text-left truncate">{m.name}</div>
              </button>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
