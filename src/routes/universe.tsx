import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Sparkles, Film, Trophy, GraduationCap, ShoppingBag, Wallet, Gamepad2,
  Heart, Calendar, Activity, Bell, MessageCircle, TrendingUp,
} from "lucide-react";
import {
  AI_RECS, CALENDAR_EVENTS, WEATHER, CHATS, LIVE_MATCHES, MOVIE_ROWS,
  COURSES, PRODUCTS, FOUNDER, ACTIVITY,
} from "@/data/mock";

export const Route = createFileRoute("/universe")({
  head: () => ({
    meta: [
      { title: "My Universe · ORBIXA" },
      { name: "description", content: "Your personal ORBIXA dashboard — chats, movies, sports, courses, shopping, payments and AI insights, all in one orbit." },
      { property: "og:title", content: "My Universe · ORBIXA" },
      { property: "og:description", content: "Your personalized digital operating system." },
    ],
  }),
  component: Universe,
});

function Stat({ icon: Icon, label, value, hint, tone }: any) {
  return (
    <div className="rounded-2xl border bg-card p-4 shadow-soft hover:-translate-y-0.5 transition">
      <div className={`flex size-9 items-center justify-center rounded-lg ${tone} text-white`}><Icon className="size-4" /></div>
      <div className="mt-3 text-2xl font-bold">{value}</div>
      <div className="text-sm font-medium">{label}</div>
      <div className="text-xs text-muted-foreground">{hint}</div>
    </div>
  );
}

function Universe() {
  const recIcon: Record<string, any> = { film: Film, shop: ShoppingBag, edu: GraduationCap, ai: Sparkles };
  return (
    <div className="space-y-6">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl gradient-cosmic text-white p-6 md:p-10 shadow-glow-pink">
        <div className="absolute -right-16 -top-16 size-80 rounded-full bg-brand-pink/30 blur-3xl" />
        <div className="absolute -left-10 -bottom-16 size-72 rounded-full bg-brand-orange/30 blur-3xl" />
        <div className="relative flex items-center gap-4">
          <img src={FOUNDER.avatar} alt="" className="size-16 rounded-full object-cover ring-2 ring-white/40" />
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold backdrop-blur"><Sparkles className="size-3.5" /> My Universe</div>
            <h1 className="mt-2 text-3xl md:text-4xl font-bold">Good morning, Captain.</h1>
            <p className="text-white/80 text-sm mt-1">Today: 3 meetings, 1 live match, 2 deliveries, ₹2,500 pending. Your day is ready.</p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <Stat icon={MessageCircle} label="Unread chats" value="12" hint="3 priority" tone="gradient-sunrise" />
        <Stat icon={Trophy} label="Live now" value="MI 184/4" hint="vs CSK · 18.2" tone="gradient-flame" />
        <Stat icon={Wallet} label="Wallet" value="₹48,920" hint="+₹2,500 today" tone="gradient-vital" />
        <Stat icon={TrendingUp} label="Creator reach" value="284K" hint="+12% / week" tone="gradient-cosmic" />
      </section>

      <div className="grid grid-cols-1 xl:grid-cols-[1fr_380px] gap-6">
        <div className="space-y-6 min-w-0">
          {/* AI advice */}
          <section className="rounded-2xl border bg-card p-5 shadow-soft">
            <h2 className="font-semibold flex items-center gap-2 mb-4"><Sparkles className="size-4 text-brand-pink" /> AI daily insights</h2>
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

          {/* Continue watching */}
          <section className="rounded-2xl border bg-card p-5 shadow-soft">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-semibold flex items-center gap-2"><Film className="size-4 text-brand-red" /> Continue watching</h2>
              <Link to="/movies" className="text-xs text-muted-foreground hover:text-foreground">All</Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {MOVIE_ROWS[0].items.slice(0, 4).map((m) => (
                <Link key={m.name} to="/movies" className="group">
                  <div className="relative overflow-hidden rounded-lg">
                    <img src={m.img} alt="" className="w-full aspect-[2/3] object-cover group-hover:scale-105 transition" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                    <div className="absolute bottom-1.5 left-1.5 text-white text-[10px] font-semibold">★ {m.rating} · {m.dur}</div>
                  </div>
                  <div className="mt-1.5 text-xs font-medium truncate">{m.name}</div>
                </Link>
              ))}
            </div>
          </section>

          {/* Courses + Shopping */}
          <div className="grid md:grid-cols-2 gap-6">
            <section className="rounded-2xl border bg-card p-5 shadow-soft">
              <h3 className="font-semibold flex items-center gap-2 mb-3"><GraduationCap className="size-4 text-brand-green" /> Continue learning</h3>
              <div className="space-y-3">
                {COURSES.slice(0, 3).map((c) => (
                  <Link key={c.title} to="/education" className="flex gap-3 rounded-xl p-2 hover:bg-muted">
                    <img src={c.img} alt="" className="size-14 rounded-lg object-cover" />
                    <div className="min-w-0">
                      <div className="text-sm font-semibold truncate">{c.title}</div>
                      <div className="text-xs text-muted-foreground">{c.teacher} · {c.hrs}h</div>
                      <div className="mt-1 h-1.5 rounded-full bg-muted overflow-hidden">
                        <div className="h-full gradient-sunrise" style={{ width: `${30 + c.lessons % 50}%` }} />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>

            <section className="rounded-2xl border bg-card p-5 shadow-soft">
              <h3 className="font-semibold flex items-center gap-2 mb-3"><ShoppingBag className="size-4 text-brand-orange" /> Shopping for you</h3>
              <div className="grid grid-cols-3 gap-2">
                {PRODUCTS.slice(0, 6).map((p) => (
                  <Link key={p.name} to="/marketplace" className="group">
                    <div className="overflow-hidden rounded-lg">
                      <img src={p.img} alt="" className="w-full aspect-square object-cover group-hover:scale-105 transition" />
                    </div>
                    <div className="mt-1 text-[11px] truncate">{p.name}</div>
                  </Link>
                ))}
              </div>
            </section>
          </div>

          {/* Gaming + Health */}
          <div className="grid md:grid-cols-2 gap-6">
            <section className="rounded-2xl border bg-card p-5 shadow-soft">
              <h3 className="font-semibold flex items-center gap-2 mb-3"><Gamepad2 className="size-4 text-brand-pink" /> Gaming today</h3>
              <ul className="text-sm space-y-2">
                <li className="flex justify-between"><span>Orbit Royale · Rank</span><span className="font-semibold">#412 <span className="text-brand-green">▲ 84</span></span></li>
                <li className="flex justify-between"><span>Daily challenge</span><span className="font-semibold">3 / 5</span></li>
                <li className="flex justify-between"><span>XP this week</span><span className="font-semibold">12,480</span></li>
                <li className="flex justify-between"><span>Friends online</span><span className="font-semibold">7</span></li>
              </ul>
            </section>
            <section className="rounded-2xl border bg-card p-5 shadow-soft">
              <h3 className="font-semibold flex items-center gap-2 mb-3"><Heart className="size-4 text-brand-red" /> Health & productivity</h3>
              <ul className="text-sm space-y-2">
                <li className="flex justify-between"><span>Steps</span><span className="font-semibold">7,420 / 10,000</span></li>
                <li className="flex justify-between"><span>Sleep last night</span><span className="font-semibold">7h 12m</span></li>
                <li className="flex justify-between"><span>Focus time today</span><span className="font-semibold">3h 48m</span></li>
                <li className="flex justify-between"><span>Mindful minutes</span><span className="font-semibold">12</span></li>
              </ul>
            </section>
          </div>
        </div>

        <aside className="space-y-5">
          {/* Calendar */}
          <section className="rounded-2xl border bg-card p-5 shadow-soft">
            <h3 className="font-semibold flex items-center gap-2 mb-3"><Calendar className="size-4 text-brand-orange" /> Today's calendar</h3>
            <ul className="space-y-2">
              {CALENDAR_EVENTS.map((e) => (
                <li key={e.title} className="flex items-center gap-3">
                  <span className={`size-2 rounded-full ${e.tone}`} />
                  <span className="text-xs font-mono w-12 text-muted-foreground">{e.time}</span>
                  <span className="text-sm truncate flex-1">{e.title}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Weather */}
          <section className="rounded-2xl gradient-cosmic text-white p-5 shadow-soft">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-white/70">{WEATHER.city}</div>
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

          {/* Recent chats */}
          <section className="rounded-2xl border bg-card p-5 shadow-soft">
            <h3 className="font-semibold flex items-center gap-2 mb-3"><MessageCircle className="size-4 text-brand-green" /> Recent chats</h3>
            <div className="space-y-3">
              {CHATS.slice(0, 4).map((c) => (
                <Link key={c.name} to="/chat" className="flex items-center gap-3 hover:bg-muted rounded-lg p-1.5">
                  <img src={c.avatar} alt="" className="size-9 rounded-full object-cover" />
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-medium truncate">{c.name}</div>
                    <div className="text-xs text-muted-foreground truncate">{c.last}</div>
                  </div>
                  {c.unread > 0 && <span className="rounded-full gradient-sunrise px-2 py-0.5 text-[10px] font-semibold text-white">{c.unread}</span>}
                </Link>
              ))}
            </div>
          </section>

          {/* Live sports */}
          <section className="rounded-2xl border bg-card p-5 shadow-soft">
            <h3 className="font-semibold flex items-center gap-2 mb-3"><span className="size-2 rounded-full bg-brand-red animate-orbit-pulse" /> Live for you</h3>
            <div className="space-y-3">
              {LIVE_MATCHES.slice(0, 2).map((m) => (
                <Link key={m.title} to="/sports" className="flex gap-3 rounded-xl p-2 hover:bg-muted">
                  <img src={m.img} alt="" className="size-14 rounded-lg object-cover" />
                  <div className="min-w-0">
                    <div className="text-[10px] uppercase tracking-wider text-brand-orange font-semibold">{m.sport}</div>
                    <div className="text-sm font-semibold truncate">{m.title}</div>
                    <div className="text-xs text-muted-foreground">{m.score}</div>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* Activity */}
          <section className="rounded-2xl border bg-card p-5 shadow-soft">
            <h3 className="font-semibold flex items-center gap-2 mb-3"><Activity className="size-4 text-brand-pink" /> Activity</h3>
            <ul className="space-y-2">
              {ACTIVITY.slice(0, 4).map((a, i) => (
                <li key={i} className="flex items-start gap-3">
                  <Bell className="size-4 text-brand-orange mt-0.5 shrink-0" />
                  <div className="text-xs flex-1">
                    <div>{a.text}</div>
                    <div className="text-muted-foreground">{a.time} ago</div>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>
    </div>
  );
}
