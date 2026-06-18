import { createFileRoute } from "@tanstack/react-router";
import { BarChart3, TrendingUp, Eye, Users, Heart } from "lucide-react";
import { ANALYTICS_SERIES } from "@/data/mock";

export const Route = createFileRoute("/analytics")({
  head: () => ({
    meta: [
      { title: "Analytics · ORBIXA" },
      { name: "description", content: "Audience and revenue analytics across your ORBIXA presence." },
      { property: "og:title", content: "Analytics · ORBIXA" },
      { property: "og:description", content: "Audience and revenue analytics." },
    ],
  }),
  component: Analytics,
});

function Sparkline({ data }: { data: number[] }) {
  const max = Math.max(...data);
  const w = 600, h = 140;
  const step = w / (data.length - 1);
  const path = data.map((v, i) => `${i === 0 ? "M" : "L"} ${i * step} ${h - (v / max) * h}`).join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-36">
      <defs>
        <linearGradient id="g" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="oklch(0.72 0.19 48)" stopOpacity="0.4" />
          <stop offset="100%" stopColor="oklch(0.72 0.19 48)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${path} L ${w} ${h} L 0 ${h} Z`} fill="url(#g)" />
      <path d={path} stroke="oklch(0.72 0.19 48)" strokeWidth="2.5" fill="none" />
    </svg>
  );
}

function Analytics() {
  return (
    <div className="space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-2"><BarChart3 className="size-6 text-brand-pink" /> Analytics</h1>
          <p className="text-sm text-muted-foreground">Last 30 days · across feed, reels, store and live.</p>
        </div>
        <select className="rounded-full border bg-card px-4 py-2 text-sm">
          <option>Last 30 days</option><option>Last 7 days</option><option>This year</option>
        </select>
      </header>

      <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { i: Eye, l: "Impressions", v: "2.4M", d: "+18%" },
          { i: Users, l: "Followers", v: "+1,284", d: "+12%" },
          { i: Heart, l: "Engagement", v: "8.4%", d: "+1.2pp" },
          { i: TrendingUp, l: "Revenue", v: "₹48,920", d: "+24%" },
        ].map((k) => (
          <div key={k.l} className="rounded-2xl border bg-card p-5 shadow-soft">
            <k.i className="size-5 text-brand-orange" />
            <div className="mt-2 text-2xl font-bold">{k.v}</div>
            <div className="text-sm font-medium">{k.l}</div>
            <div className="text-xs text-brand-green">{k.d}</div>
          </div>
        ))}
      </section>

      <section className="rounded-2xl border bg-card p-5 shadow-soft">
        <h2 className="font-semibold mb-2">Reach over time</h2>
        <Sparkline data={ANALYTICS_SERIES} />
      </section>

      <section className="grid md:grid-cols-2 gap-4">
        <div className="rounded-2xl border bg-card p-5 shadow-soft">
          <h3 className="font-semibold mb-3">Audience demographics</h3>
          <ul className="space-y-2 text-sm">
            {[["18-24", 32], ["25-34", 41], ["35-44", 18], ["45+", 9]].map(([label, pct]) => (
              <li key={label as string}>
                <div className="flex justify-between text-xs"><span>{label}</span><span>{pct}%</span></div>
                <div className="h-2 rounded-full bg-muted overflow-hidden"><div className="h-full gradient-sunrise" style={{ width: `${pct}%` }} /></div>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border bg-card p-5 shadow-soft">
          <h3 className="font-semibold mb-3">Top regions</h3>
          <ul className="space-y-2 text-sm">
            {[["India", 58], ["United States", 14], ["UAE", 9], ["UK", 7], ["Singapore", 5]].map(([label, pct]) => (
              <li key={label as string}>
                <div className="flex justify-between text-xs"><span>{label}</span><span>{pct}%</span></div>
                <div className="h-2 rounded-full bg-muted overflow-hidden"><div className="h-full gradient-cosmic" style={{ width: `${pct}%` }} /></div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
