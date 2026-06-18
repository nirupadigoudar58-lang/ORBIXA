import { createFileRoute } from "@tanstack/react-router";
import { Newspaper, TrendingUp } from "lucide-react";
import { NEWS } from "@/data/mock";

export const Route = createFileRoute("/news")({
  head: () => ({
    meta: [
      { title: "News · ORBIXA" },
      { name: "description", content: "Personalized news across tech, sports, finance and entertainment." },
      { property: "og:title", content: "News · ORBIXA" },
      { property: "og:description", content: "Personalized news for you." },
    ],
  }),
  component: News,
});

const CATS = ["For you", "Tech", "Sports", "Finance", "Entertainment", "Local"];

function News() {
  const all = [...NEWS, ...NEWS, ...NEWS];
  return (
    <div className="space-y-6">
      <header className="rounded-3xl gradient-cosmic text-white p-6 md:p-8 shadow-soft">
        <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold backdrop-blur"><Newspaper className="size-3.5" /> Orbixa News</div>
        <h1 className="mt-2 text-3xl md:text-4xl font-bold">Today, summarised by AI.</h1>
        <p className="text-white/80 text-sm mt-1">Personalized to your interests · {new Date().toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" })}</p>
      </header>

      <div className="flex gap-2 overflow-x-auto scrollbar-none">
        {CATS.map((c, i) => (
          <button key={c} className={`shrink-0 px-4 py-1.5 rounded-full text-sm font-medium ${i === 0 ? "gradient-sunrise text-white" : "border hover:bg-muted"}`}>{c}</button>
        ))}
      </div>

      <article className="grid md:grid-cols-[1.4fr_1fr] gap-4 rounded-2xl border bg-card overflow-hidden shadow-soft">
        <img src={all[0].img} alt="" className="w-full h-64 md:h-full object-cover" />
        <div className="p-5 flex flex-col">
          <div className="text-xs font-semibold text-brand-orange uppercase">{all[0].cat} · Top story</div>
          <h2 className="mt-2 text-2xl font-bold">{all[0].title}</h2>
          <p className="mt-2 text-sm text-muted-foreground">AI summary: A new wave of multimodal capabilities is reshaping how creators work — image, video, and voice now flow through a single assistant context.</p>
          <div className="mt-auto pt-3 text-xs text-muted-foreground">{all[0].src} · {all[0].time} ago</div>
        </div>
      </article>

      <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {all.slice(1).map((n, i) => (
          <article key={i} className="rounded-2xl border bg-card overflow-hidden shadow-soft hover:-translate-y-0.5 transition">
            <img src={n.img} alt="" className="w-full aspect-video object-cover" />
            <div className="p-4">
              <div className="text-xs font-semibold text-brand-pink uppercase">{n.cat}</div>
              <h3 className="mt-1 font-semibold leading-snug">{n.title}</h3>
              <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                <span>{n.src} · {n.time} ago</span>
                <span className="inline-flex items-center gap-1 text-brand-orange"><TrendingUp className="size-3" /> Trending</span>
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
