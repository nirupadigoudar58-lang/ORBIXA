import { createFileRoute, Link } from "@tanstack/react-router";
import { Building2, TrendingUp, TrendingDown, Briefcase, Megaphone, Users } from "lucide-react";
import { BUSINESS_KPIS } from "@/data/mock";

export const Route = createFileRoute("/business")({
  head: () => ({
    meta: [
      { title: "Business Hub · ORBIXA" },
      { name: "description", content: "Run your business on ORBIXA — pages, hiring, advertising and analytics." },
      { property: "og:title", content: "Business Hub · ORBIXA" },
      { property: "og:description", content: "Pages, hiring, advertising and analytics in one hub." },
    ],
  }),
  component: Business,
});

function Business() {
  return (
    <div className="space-y-6">
      <header className="rounded-3xl gradient-cosmic text-white p-6 md:p-10 shadow-soft">
        <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold backdrop-blur"><Building2 className="size-3.5" /> Orbixa Business</div>
        <h1 className="mt-2 text-3xl md:text-4xl font-bold">Run your company in orbit.</h1>
        <p className="text-white/80 text-sm mt-1">Company profile · Hiring · Advertising · Analytics</p>
      </header>

      <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {BUSINESS_KPIS.map((k) => (
          <div key={k.label} className="rounded-2xl border bg-card p-5 shadow-soft">
            <div className="text-xs text-muted-foreground">{k.label}</div>
            <div className="mt-1 text-2xl font-bold">{k.value}</div>
            <div className={`mt-1 inline-flex items-center gap-1 text-xs font-semibold ${k.up ? "text-brand-green" : "text-brand-red"}`}>
              {k.up ? <TrendingUp className="size-3" /> : <TrendingDown className="size-3" />} {k.delta}
            </div>
          </div>
        ))}
      </section>

      <section className="grid md:grid-cols-3 gap-4">
        {[
          { i: Briefcase, t: "Hiring", d: "Post jobs, screen with AI, schedule interviews.", c: "gradient-sunrise" },
          { i: Megaphone, t: "Advertising", d: "Launch campaigns across feed, reels and search.", c: "gradient-flame" },
          { i: Users, t: "Company profile", d: "Showcase your team, products and milestones.", c: "gradient-vital" },
        ].map((s) => (
          <Link key={s.t} to="/analytics" className="rounded-2xl border bg-card p-5 shadow-soft hover:-translate-y-0.5 transition">
            <div className={`flex size-10 items-center justify-center rounded-xl ${s.c} text-white`}><s.i className="size-5" /></div>
            <div className="mt-3 font-semibold">{s.t}</div>
            <div className="text-sm text-muted-foreground">{s.d}</div>
          </Link>
        ))}
      </section>
    </div>
  );
}
