import { createFileRoute, Link } from "@tanstack/react-router";
import { BadgeCheck, Camera, Film, ShoppingBag, GraduationCap, Gamepad2, Trophy, Wallet, Sparkles, Heart, MessageCircle } from "lucide-react";
import { FOUNDER, POSTS, MOVIE_ROWS, COURSES, PRODUCTS, AVATARS } from "@/data/mock";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "Profile · ORBIXA" },
      { name: "description", content: "Your ORBIXA profile — posts, videos, achievements, badges and personal AI." },
      { property: "og:title", content: "Profile · ORBIXA" },
      { property: "og:description", content: "Your ORBIXA profile and creator stats." },
    ],
  }),
  component: Profile,
});

const TABS = ["Posts", "Videos", "Listings", "Courses", "Gaming", "Movies"];

function Profile() {
  return (
    <div className="space-y-6">
      {/* Cover */}
      <section className="relative rounded-3xl overflow-hidden shadow-soft">
        <img src="https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1600&h=500&q=80" alt="" className="w-full h-56 md:h-72 object-cover" />
        <button className="absolute top-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-black/40 backdrop-blur px-3 py-1.5 text-xs text-white"><Camera className="size-3.5" /> Change cover</button>
      </section>

      <section className="-mt-16 px-4 md:px-8 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div className="flex items-end gap-4">
          <div className="rounded-full p-1 gradient-sunrise animate-orbit-pulse">
            <img src={FOUNDER.avatar} alt="" className="size-28 md:size-32 rounded-full object-cover border-4 border-background" />
          </div>
          <div className="pb-2">
            <div className="flex items-center gap-2 text-2xl font-bold">{FOUNDER.name} <BadgeCheck className="size-5 text-brand-orange" /></div>
            <div className="text-sm text-muted-foreground">@nirupadi · Creator · Founder · Bengaluru</div>
            <div className="mt-2 flex gap-4 text-sm">
              <span><b>284K</b> <span className="text-muted-foreground">followers</span></span>
              <span><b>1,204</b> <span className="text-muted-foreground">following</span></span>
              <span><b>3,492</b> <span className="text-muted-foreground">posts</span></span>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="rounded-full gradient-sunrise text-white text-sm font-semibold px-5 py-2 shadow-glow-orange">Edit profile</button>
          <button className="rounded-full border text-sm font-semibold px-5 py-2 hover:bg-muted">Share</button>
        </div>
      </section>

      {/* Badges */}
      <section className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3 px-1">
        {[
          { i: Trophy, l: "Top 1% Creator", t: "gradient-sunrise" },
          { i: BadgeCheck, l: "Verified", t: "gradient-vital" },
          { i: Film, l: "1M Views", t: "gradient-flame" },
          { i: Gamepad2, l: "Gold Tier", t: "gradient-cosmic" },
          { i: Sparkles, l: "AI Power User", t: "gradient-sunrise" },
          { i: Heart, l: "Community Hero", t: "gradient-flame" },
        ].map((b) => (
          <div key={b.l} className="rounded-2xl border bg-card p-3 text-center shadow-soft">
            <div className={`mx-auto flex size-10 items-center justify-center rounded-xl ${b.t} text-white`}><b.i className="size-5" /></div>
            <div className="mt-2 text-xs font-medium">{b.l}</div>
          </div>
        ))}
      </section>

      {/* Tabs */}
      <section className="rounded-2xl border bg-card p-2 flex gap-1 overflow-x-auto scrollbar-none">
        {TABS.map((t, i) => (
          <button key={t} className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap ${i === 0 ? "gradient-sunrise text-white shadow-glow-orange" : "hover:bg-muted"}`}>{t}</button>
        ))}
      </section>

      {/* Posts grid */}
      <section className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {POSTS.concat(POSTS).slice(0, 9).map((p, i) => (
          <div key={i} className="relative group overflow-hidden rounded-xl border">
            <img src={p.image} alt="" className="w-full aspect-square object-cover group-hover:scale-105 transition" />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center gap-4 text-white text-sm font-semibold">
              <span className="flex items-center gap-1"><Heart className="size-4" /> {p.likes.toLocaleString()}</span>
              <span className="flex items-center gap-1"><MessageCircle className="size-4" /> {p.comments}</span>
            </div>
          </div>
        ))}
      </section>

      {/* Stats strips */}
      <div className="grid md:grid-cols-3 gap-4">
        <Link to="/movies" className="rounded-2xl border bg-card p-5 shadow-soft hover:-translate-y-0.5 transition">
          <Film className="size-5 text-brand-red" />
          <div className="mt-2 text-2xl font-bold">128</div>
          <div className="text-sm text-muted-foreground">Movies watched</div>
        </Link>
        <Link to="/education" className="rounded-2xl border bg-card p-5 shadow-soft hover:-translate-y-0.5 transition">
          <GraduationCap className="size-5 text-brand-green" />
          <div className="mt-2 text-2xl font-bold">12</div>
          <div className="text-sm text-muted-foreground">Courses completed</div>
        </Link>
        <Link to="/marketplace" className="rounded-2xl border bg-card p-5 shadow-soft hover:-translate-y-0.5 transition">
          <ShoppingBag className="size-5 text-brand-orange" />
          <div className="mt-2 text-2xl font-bold">47</div>
          <div className="text-sm text-muted-foreground">Marketplace orders</div>
        </Link>
        <Link to="/sports" className="rounded-2xl border bg-card p-5 shadow-soft hover:-translate-y-0.5 transition">
          <Trophy className="size-5 text-brand-orange" />
          <div className="mt-2 text-2xl font-bold">38</div>
          <div className="text-sm text-muted-foreground">Live matches</div>
        </Link>
        <Link to="/pay" className="rounded-2xl border bg-card p-5 shadow-soft hover:-translate-y-0.5 transition">
          <Wallet className="size-5 text-brand-green" />
          <div className="mt-2 text-2xl font-bold">₹2.4L</div>
          <div className="text-sm text-muted-foreground">Pay volume (90d)</div>
        </Link>
        <Link to="/ai" className="rounded-2xl border bg-card p-5 shadow-soft hover:-translate-y-0.5 transition">
          <Sparkles className="size-5 text-brand-pink" />
          <div className="mt-2 text-2xl font-bold">1,204</div>
          <div className="text-sm text-muted-foreground">AI tasks automated</div>
        </Link>
      </div>
    </div>
  );
}
