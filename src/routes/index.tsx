import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Heart, MessageCircle, Share2, Bookmark, MoreHorizontal, Plus, TrendingUp,
  Film, ShoppingBag, Wallet, Gamepad2, Sparkles, Play, GraduationCap,
  BadgeCheck, Activity, Newspaper, Cloud, Calendar, Volume2, UserPlus,
  Search, Music, MessagesSquare,
} from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import {
  STORIES, POSTS, ACTIVITY, LIVE_MATCHES, MOVIE_ROWS, FOUNDER,
  REELS, TRENDING, SUGGESTIONS, NEWS, WEATHER, CALENDAR_EVENTS, AI_RECS,
} from "@/data/mock";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Home · ORBIXA" },
      { name: "description", content: "Welcome to ORBIXA — one app for chat, learning, shopping, payments, movies, music and AI." },
      { property: "og:title", content: "Home · ORBIXA" },
      { property: "og:description", content: "Chat. Learn. Shop. Pay. Watch. Powered by AI." },
    ],
  }),
  component: Home,
});

const QUICK = [
  { to: "/education", label: "Continue Learning", icon: GraduationCap, tone: "gradient-vital" },
  { to: "/chat", label: "Messages", icon: MessagesSquare, tone: "gradient-sunrise" },
  { to: "/pay", label: "Payments", icon: Wallet, tone: "gradient-flame" },
  { to: "/marketplace", label: "Shopping", icon: ShoppingBag, tone: "gradient-sunrise" },
  { to: "/movies", label: "Movies", icon: Film, tone: "gradient-cosmic" },
  { to: "/music", label: "Music", icon: Music, tone: "gradient-vital" },
  { to: "/gaming", label: "Gaming", icon: Gamepad2, tone: "gradient-flame" },
  { to: "/ai", label: "AI Assistant", icon: Sparkles, tone: "gradient-cosmic" },
] as const;

function greet() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}

function Home() {
  const { user } = useAuth();
  const recIcon: Record<string, any> = { film: Film, shop: ShoppingBag, edu: Sparkles, ai: Sparkles };
  const name = user?.user_metadata?.display_name || user?.email?.split("@")[0] || "friend";
  return (
    <div className="space-y-6">
      {/* Welcome */}
      <section className="space-y-4 animate-fade-in">
        <div>
          <div className="text-sm text-muted-foreground">{greet()},</div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
            Welcome to <span className="text-gradient-sunrise">ORBIXA</span> <span className="font-normal">— {name} 👋</span>
          </h1>
          <p className="text-sm text-muted-foreground mt-1">One platform. Infinite possibilities.</p>
        </div>

        {/* Hero search */}
        <div className="flex items-center gap-2 rounded-2xl bg-card border shadow-soft px-4 py-3 hover:border-brand-orange/50 transition">
          <Search className="size-5 text-muted-foreground shrink-0" />
          <input
            placeholder="Search anything — people, movies, courses, products…"
            className="flex-1 bg-transparent outline-none text-sm placeholder:text-muted-foreground"
          />
          <Link to="/ai" className="hidden sm:inline-flex items-center gap-1.5 rounded-full gradient-sunrise text-white px-3 py-1.5 text-xs font-semibold shadow-glow-orange hover:scale-105 transition">
            <Sparkles className="size-3.5" /> Ask AI
          </Link>
        </div>
      </section>

      {/* Quick access tiles */}
      <section className="grid grid-cols-4 md:grid-cols-8 gap-3">
        {QUICK.map(({ to, label, icon: Icon, tone }) => (
          <Link
            key={to}
            to={to}
            className="group flex flex-col items-center gap-2 rounded-2xl border bg-card p-3 hover:-translate-y-1 hover:shadow-soft transition"
          >
            <span className={`grid place-items-center size-12 rounded-xl ${tone} text-white shadow-soft group-hover:scale-110 transition`}>
              <Icon className="size-5" />
            </span>
            <span className="text-[11px] font-medium text-center leading-tight">{label}</span>
          </Link>
        ))}
      </section>

      {/* Trending bar */}
      <section className="glass rounded-2xl p-3 flex items-center gap-3 overflow-x-auto scrollbar-none">
        <span className="inline-flex items-center gap-1 rounded-full gradient-flame text-white px-3 py-1 text-xs font-semibold shrink-0"><TrendingUp className="size-3.5" /> Trending</span>
        {TRENDING.map((t) => (
          <button key={t.tag} className="shrink-0 flex items-baseline gap-2 px-3 py-1 rounded-full hover:bg-muted">
            <span className={`text-sm font-semibold ${t.tone}`}>{t.tag}</span>
            <span className="text-xs text-muted-foreground">{t.posts}</span>
          </button>
        ))}
      </section>


      <div className="grid grid-cols-1 xl:grid-cols-[1fr_360px] gap-6">
        {/* Feed column */}
        <div className="space-y-6 min-w-0">
          {/* Stories */}
          <section className="glass rounded-2xl p-4">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-semibold">Stories</h2>
              <button className="text-xs text-muted-foreground hover:text-foreground">View all</button>
            </div>
            <div className="flex gap-4 overflow-x-auto scrollbar-none pb-1">
              {STORIES.map((s) => (
                <button key={s.name} className="flex flex-col items-center gap-2 shrink-0 w-20">
                  <div className="relative">
                    <div className="rounded-full p-[2.5px] gradient-sunrise">
                      <img src={s.avatar} alt={s.name} className="size-16 rounded-full object-cover border-2 border-background" />
                    </div>
                    {s.own && (
                      <span className="absolute -bottom-1 -right-1 grid place-items-center size-5 rounded-full bg-brand-orange text-white border-2 border-background">
                        <Plus className="size-3" />
                      </span>
                    )}
                  </div>
                  <span className="truncate w-full text-center text-xs">{s.name}</span>
                </button>
              ))}
            </div>
          </section>

          {/* Reels */}
          <section className="glass rounded-2xl p-4">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-semibold flex items-center gap-2"><Play className="size-4 text-brand-pink fill-current" /> Reels</h2>
              <button className="text-xs text-muted-foreground hover:text-foreground">Explore</button>
            </div>
            <div className="flex gap-3 overflow-x-auto scrollbar-none pb-1">
              {REELS.map((r) => (
                <button key={r.user} className="relative shrink-0 w-36 aspect-[9/16] rounded-2xl overflow-hidden group">
                  <img src={r.img} alt="" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />
                  <div className="absolute top-2 left-2 inline-flex items-center gap-1 rounded-full bg-black/50 text-white px-2 py-0.5 text-[10px] backdrop-blur">
                    <Play className="size-2.5 fill-current" /> {r.views}
                  </div>
                  <div className="absolute bottom-2 left-2 right-2 text-left text-white">
                    <div className="text-xs font-semibold truncate">@{r.user}</div>
                    <div className="text-[10px] text-white/80 truncate flex items-center gap-1"><Volume2 className="size-2.5" /> {r.song}</div>
                    <div className="mt-1 text-[10px] flex items-center gap-1"><Heart className="size-3 fill-current text-brand-pink" /> {r.likes}</div>
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* AI Recommendations */}
          <section className="rounded-2xl border bg-card p-5 shadow-soft">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-semibold flex items-center gap-2"><Sparkles className="size-4 text-brand-pink" /> AI picks for you</h2>
              <Link to="/ai" className="text-xs text-muted-foreground hover:text-foreground">Ask OrbixAI →</Link>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              {AI_RECS.map((r) => {
                const Ic = recIcon[r.icon] ?? Sparkles;
                return (
                  <Link key={r.title} to={r.to} className="group rounded-xl border p-3 hover:border-brand-orange/60 hover:bg-muted/40 transition flex gap-3">
                    <div className="flex size-10 items-center justify-center rounded-lg gradient-sunrise text-white shrink-0"><Ic className="size-5" /></div>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold truncate group-hover:text-brand-orange">{r.title}</div>
                      <div className="text-xs text-muted-foreground">{r.reason}</div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>

          {/* Feed */}
          <section className="space-y-5">
            {POSTS.map((p, i) => (
              <article key={p.user + p.caption} className="rounded-2xl bg-card shadow-soft overflow-hidden border">
                <header className="flex items-center gap-3 p-4">
                  <img src={p.avatar} alt={p.user} className="size-10 rounded-full object-cover" />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold flex items-center gap-1">
                      {p.user} <BadgeCheck className="size-3.5 text-brand-orange" />
                      <span className="text-muted-foreground font-normal">· {p.role}</span>
                    </div>
                    <div className="text-xs text-muted-foreground">{p.loc}</div>
                  </div>
                  <button className="rounded-full p-2 hover:bg-muted"><MoreHorizontal className="size-4" /></button>
                </header>
                <div className="relative">
                  <img src={p.image} alt="" className="w-full aspect-[4/3] object-cover" />
                  {i % 2 === 1 && (
                    <button className="absolute inset-0 grid place-items-center bg-black/0 hover:bg-black/20 transition">
                      <span className="size-14 rounded-full bg-white/90 grid place-items-center shadow-glow-orange"><Play className="size-6 fill-current text-brand-navy" /></span>
                    </button>
                  )}
                  <div className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-black/50 backdrop-blur text-white px-2 py-0.5 text-[10px]">
                    <Activity className="size-2.5" /> {(p.likes / 12).toFixed(0)} views/min
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex items-center gap-4">
                    <button className="flex items-center gap-1.5 text-sm font-medium hover:text-brand-red"><Heart className="size-5" /> {p.likes.toLocaleString()}</button>
                    <button className="flex items-center gap-1.5 text-sm font-medium hover:text-brand-orange"><MessageCircle className="size-5" /> {p.comments}</button>
                    <button className="hover:text-brand-pink"><Share2 className="size-5" /></button>
                    <button className="ml-auto hover:text-brand-orange"><Bookmark className="size-5" /></button>
                  </div>
                  <p className="mt-3 text-sm"><span className="font-semibold">{p.user}</span> {p.caption}</p>
                  <div className="mt-2 space-y-1 text-xs">
                    <div><span className="font-semibold">priya.designs</span> <span className="text-muted-foreground">Stunning capture 🌅</span></div>
                    <div><span className="font-semibold">arjun.m</span> <span className="text-muted-foreground">Adding to my watchlist!</span></div>
                  </div>
                  <button className="mt-1 text-xs text-muted-foreground hover:text-foreground">View all {p.comments} comments</button>
                </div>
              </article>
            ))}
            <button className="w-full rounded-2xl border-2 border-dashed py-6 text-sm text-muted-foreground hover:bg-muted hover:text-foreground transition">
              Loading more posts…
            </button>
          </section>
        </div>

        {/* Right column */}
        <aside className="space-y-5">
          {/* Weather */}
          <section className="rounded-2xl gradient-cosmic text-white p-5 shadow-soft">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-white/70 flex items-center gap-1"><Cloud className="size-3" /> {WEATHER.city}</div>
                <div className="text-4xl font-bold mt-1">{WEATHER.temp}°</div>
                <div className="text-xs text-white/80">{WEATHER.cond} · H {WEATHER.hi}° L {WEATHER.lo}°</div>
              </div>
              <div className="text-5xl">⛅</div>
            </div>
            <div className="mt-4 grid grid-cols-6 gap-1 text-center">
              {WEATHER.hourly.map((h) => (
                <div key={h.t} className="rounded-md bg-white/10 py-1.5">
                  <div className="text-[10px] text-white/70">{h.t}</div>
                  <div className="text-sm font-semibold">{h.c}°</div>
                </div>
              ))}
            </div>
          </section>

          {/* News */}
          <section className="glass rounded-2xl p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold flex items-center gap-2"><Newspaper className="size-4 text-brand-orange" /> Daily news</h3>
              <Link to="/news" className="text-xs text-muted-foreground hover:text-foreground">All</Link>
            </div>
            <div className="space-y-3">
              {NEWS.slice(0, 3).map((n) => (
                <Link key={n.title} to="/news" className="flex gap-3 rounded-xl p-1.5 hover:bg-muted">
                  <img src={n.img} alt="" className="size-14 rounded-lg object-cover" />
                  <div className="min-w-0">
                    <div className="text-[10px] uppercase tracking-wider text-brand-pink font-semibold">{n.cat}</div>
                    <div className="text-xs font-semibold leading-snug line-clamp-2">{n.title}</div>
                    <div className="text-[10px] text-muted-foreground mt-0.5">{n.src} · {n.time}</div>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* Friend suggestions */}
          <section className="glass rounded-2xl p-4">
            <h3 className="font-semibold flex items-center gap-2 mb-3"><UserPlus className="size-4 text-brand-green" /> Suggested for you</h3>
            <div className="space-y-3">
              {SUGGESTIONS.map((s) => (
                <div key={s.handle} className="flex items-center gap-3">
                  <img src={s.avatar} alt="" className="size-10 rounded-full object-cover" />
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold truncate">{s.name}</div>
                    <div className="text-xs text-muted-foreground truncate">{s.handle} · {s.mutual} mutual</div>
                  </div>
                  <button className="rounded-full gradient-sunrise text-white text-xs font-semibold px-3 py-1.5">Follow</button>
                </div>
              ))}
            </div>
          </section>

          {/* Calendar */}
          <section className="glass rounded-2xl p-4">
            <h3 className="font-semibold flex items-center gap-2 mb-3"><Calendar className="size-4 text-brand-orange" /> Today</h3>
            <ul className="space-y-2">
              {CALENDAR_EVENTS.map((e) => (
                <li key={e.title} className="flex items-center gap-3">
                  <span className={`size-2 rounded-full ${e.tone}`} />
                  <span className="text-xs font-mono w-10 text-muted-foreground">{e.time}</span>
                  <span className="text-xs truncate flex-1">{e.title}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Founder */}
          <section className="rounded-2xl gradient-cosmic text-white p-5 shadow-glow-orange">
            <div className="flex items-center gap-3">
              <img src={FOUNDER.avatar} alt="Nirupadi Goudar" className="size-14 rounded-full object-cover ring-2 ring-white/40" />
              <div>
                <div className="font-semibold flex items-center gap-1">{FOUNDER.name} <BadgeCheck className="size-4 text-brand-orange" /></div>
                <div className="text-xs text-white/80">{FOUNDER.title}</div>
              </div>
            </div>
            <p className="mt-3 text-sm italic text-white/90">"{FOUNDER.motto}"</p>
            <Link to="/studio" className="mt-4 inline-flex w-full justify-center rounded-lg bg-white/95 px-3 py-2 text-sm font-semibold text-brand-navy hover:bg-white">
              Open Creator Studio →
            </Link>
          </section>

          {/* Live sports */}
          <section className="glass rounded-2xl p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold flex items-center gap-2"><span className="size-2 rounded-full bg-brand-red animate-orbit-pulse" /> Now Live</h3>
              <Link to="/sports" className="text-xs text-muted-foreground hover:text-foreground">All sports</Link>
            </div>
            <div className="space-y-3">
              {LIVE_MATCHES.slice(0, 3).map((m) => (
                <Link key={m.title} to="/sports" className="flex gap-3 rounded-xl p-2 hover:bg-muted">
                  <img src={m.img} alt="" className="size-16 rounded-lg object-cover" />
                  <div className="min-w-0">
                    <div className="text-[10px] uppercase tracking-wider text-brand-orange font-semibold">{m.sport}</div>
                    <div className="text-sm font-semibold truncate">{m.title}</div>
                    <div className="text-xs text-muted-foreground">{m.score}</div>
                    {m.live && <div className="text-[10px] text-brand-red font-semibold mt-0.5">● {m.viewers} watching</div>}
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* Activity */}
          <section className="glass rounded-2xl p-4">
            <h3 className="font-semibold flex items-center gap-2 mb-3"><Activity className="size-4 text-brand-pink" /> Activity</h3>
            <ul className="space-y-3">
              {ACTIVITY.map((a, i) => (
                <li key={i} className="flex items-start gap-3">
                  {a.avatar ? (
                    <img src={a.avatar} alt="" className="size-9 rounded-full object-cover" />
                  ) : (
                    <div className="size-9 grid place-items-center rounded-full gradient-sunrise text-white">
                      <Sparkles className="size-4" />
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="text-sm">{a.text}</div>
                    <div className="text-xs text-muted-foreground">{a.time} ago</div>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          {/* Continue watching */}
          <section className="glass rounded-2xl p-4">
            <h3 className="font-semibold mb-3">Continue Watching</h3>
            <div className="grid grid-cols-2 gap-3">
              {MOVIE_ROWS[0].items.slice(0, 4).map((m) => (
                <Link key={m.name} to="/movies" className="group">
                  <div className="relative overflow-hidden rounded-lg">
                    <img src={m.img} alt={m.name} className="w-full aspect-[2/3] object-cover group-hover:scale-105 transition" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                    <span className="absolute bottom-1.5 left-1.5 text-[10px] text-white font-semibold">★ {m.rating}</span>
                  </div>
                  <div className="mt-1.5 text-xs font-medium truncate">{m.name}</div>
                </Link>
              ))}
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
