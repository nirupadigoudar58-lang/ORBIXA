import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/ui/PageHeader";
import { FOUNDER } from "@/data/mock";
import { BadgeCheck, Upload, Video, Camera, Radio, BarChart3, DollarSign, Eye, ThumbsUp, Users } from "lucide-react";

export const Route = createFileRoute("/studio")({
  head: () => ({ meta: [{ title: "Owner Studio · ORBIXA" }, { name: "description", content: "Creator & founder dashboard: upload, go live, analytics, monetization." }] }),
  component: StudioPage,
});

function StudioPage() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Founder & Creator" title="Owner Studio" description="Run the ORBIXA universe — upload, broadcast, analyze and monetize." tone="gradient-cosmic" />

      <section className="rounded-2xl border bg-card p-6 flex flex-col md:flex-row md:items-center gap-6">
        <img src={FOUNDER.avatar} alt="Nirupadi Goudar" className="size-24 rounded-2xl object-cover ring-4 ring-brand-orange/40" />
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold">{FOUNDER.name}</h2>
            <BadgeCheck className="size-5 text-brand-orange" />
            <span className="text-xs rounded-full gradient-sunrise text-white px-2 py-0.5 font-semibold">Founder</span>
          </div>
          <p className="text-sm text-muted-foreground">{FOUNDER.title}</p>
          <p className="mt-2 italic text-sm">"{FOUNDER.motto}"</p>
        </div>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="rounded-xl bg-muted px-4 py-3"><div className="text-xs text-muted-foreground">Users</div><div className="text-lg font-bold">128.4M</div></div>
          <div className="rounded-xl bg-muted px-4 py-3"><div className="text-xs text-muted-foreground">Creators</div><div className="text-lg font-bold">4.2M</div></div>
          <div className="rounded-xl bg-muted px-4 py-3"><div className="text-xs text-muted-foreground">Posts</div><div className="text-lg font-bold">1.8B</div></div>
          <div className="rounded-xl bg-muted px-4 py-3"><div className="text-xs text-muted-foreground">Revenue</div><div className="text-lg font-bold">$284M</div></div>
        </div>
      </section>

      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: Camera, label: "Upload Photo", tone: "gradient-sunrise" },
          { icon: Video, label: "Upload Video", tone: "gradient-flame" },
          { icon: Radio, label: "Go Live", tone: "gradient-vital" },
          { icon: Upload, label: "Schedule Post", tone: "gradient-cosmic" },
        ].map((a) => (
          <button key={a.label} className="group rounded-2xl border bg-card p-5 hover:-translate-y-0.5 transition text-left">
            <div className={`grid place-items-center size-12 rounded-xl ${a.tone} text-white`}><a.icon className="size-5" /></div>
            <div className="mt-3 font-semibold">{a.label}</div>
            <div className="text-xs text-muted-foreground">Tap to start</div>
          </button>
        ))}
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {[
          { icon: Eye, label: "Total Views", value: "12.4M", change: "+8.2%", tone: "gradient-cosmic" },
          { icon: ThumbsUp, label: "Engagement", value: "9.1%", change: "+1.2%", tone: "gradient-sunrise" },
          { icon: DollarSign, label: "Earnings", value: "₹4.82L", change: "+22%", tone: "gradient-vital" },
        ].map((s) => (
          <div key={s.label} className="rounded-2xl border bg-card p-5">
            <div className="flex items-center justify-between">
              <div className={`grid place-items-center size-10 rounded-xl ${s.tone} text-white`}><s.icon className="size-5" /></div>
              <span className="text-xs font-semibold text-brand-green">{s.change}</span>
            </div>
            <div className="mt-3 text-2xl font-bold">{s.value}</div>
            <div className="text-sm text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </section>

      <section className="rounded-2xl border bg-card p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold flex items-center gap-2"><BarChart3 className="size-4" /> This Week</h3>
          <select className="text-xs rounded-md border px-2 py-1 bg-background">
            <option>Last 7 days</option><option>Last 30 days</option>
          </select>
        </div>
        <div className="flex items-end gap-2 h-40">
          {[40, 65, 50, 80, 72, 95, 88].map((h, i) => (
            <div key={i} className="flex-1 rounded-t-lg gradient-sunrise" style={{ height: `${h}%` }} />
          ))}
        </div>
        <div className="mt-2 flex justify-between text-xs text-muted-foreground">
          {["M","T","W","T","F","S","S"].map((d, i) => <span key={i}>{d}</span>)}
        </div>
      </section>

      <section className="rounded-2xl gradient-sunrise text-white p-6 flex items-center gap-4">
        <Users className="size-10" />
        <div className="flex-1">
          <div className="font-semibold">Monetization is active</div>
          <div className="text-sm text-white/85">You're earning from ads, super-fans, and ORBIXA Premium views.</div>
        </div>
        <button className="rounded-lg bg-white/95 px-4 py-2 text-sm font-semibold text-brand-navy">Manage</button>
      </section>
    </div>
  );
}
