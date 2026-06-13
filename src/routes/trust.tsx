import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/ui/PageHeader";
import { Shield, Lock, Smartphone, KeyRound, Eye, MapPin, BadgeCheck } from "lucide-react";

export const Route = createFileRoute("/trust")({
  head: () => ({ meta: [{ title: "Trust Center · ORBIXA" }, { name: "description", content: "Account security, devices, privacy controls and verified status." }] }),
  component: TrustPage,
});

const DEVICES = [
  { name: "iPhone 17 Pro", loc: "Mumbai, IN", time: "Active now", current: true },
  { name: "MacBook Pro 16", loc: "Mumbai, IN", time: "3h ago", current: false },
  { name: "iPad Air", loc: "Goa, IN", time: "2d ago", current: false },
  { name: "Chrome · Windows", loc: "Bengaluru, IN", time: "1w ago", current: false },
];

function TrustPage() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Security" title="Trust Center" description="Your account is verified, encrypted and monitored 24/7." tone="gradient-vital"
        actions={<div className="flex items-center gap-2 rounded-full bg-white/20 backdrop-blur px-4 py-2 text-sm font-semibold"><BadgeCheck className="size-4" /> Verified Account</div>} />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { icon: Shield, label: "Security Score", value: "92 / 100", hint: "Excellent" },
          { icon: KeyRound, label: "2FA", value: "Enabled", hint: "Authenticator app" },
          { icon: Eye, label: "Privacy", value: "Friends", hint: "Profile visibility" },
        ].map((c) => (
          <div key={c.label} className="glass rounded-2xl p-5 shadow-soft">
            <div className="flex items-center gap-3">
              <div className="grid place-items-center size-11 rounded-xl gradient-vital text-white"><c.icon className="size-5" /></div>
              <div>
                <div className="text-xs uppercase text-muted-foreground tracking-wider">{c.label}</div>
                <div className="text-xl font-bold">{c.value}</div>
                <div className="text-xs text-muted-foreground">{c.hint}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="rounded-2xl border bg-card p-5">
          <h3 className="font-semibold flex items-center gap-2"><Smartphone className="size-4" /> Devices & Sessions</h3>
          <ul className="mt-3 divide-y">
            {DEVICES.map((d) => (
              <li key={d.name} className="flex items-center gap-3 py-3">
                <div className="grid place-items-center size-10 rounded-lg bg-muted"><Smartphone className="size-4" /></div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold flex items-center gap-2">{d.name}{d.current && <span className="rounded-full bg-brand-green/15 text-brand-green text-[10px] px-2 py-0.5">This device</span>}</div>
                  <div className="text-xs text-muted-foreground flex items-center gap-1"><MapPin className="size-3" /> {d.loc} · {d.time}</div>
                </div>
                {!d.current && <button className="text-xs text-brand-red font-semibold hover:underline">Sign out</button>}
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border bg-card p-5">
          <h3 className="font-semibold flex items-center gap-2"><Lock className="size-4" /> Privacy Controls</h3>
          <div className="mt-3 space-y-3">
            {[
              { label: "Private account", on: false },
              { label: "Story replies from friends only", on: true },
              { label: "Hide activity status", on: false },
              { label: "Require approval for tags", on: true },
              { label: "Block screenshots in DMs", on: true },
            ].map((t) => (
              <label key={t.label} className="flex items-center justify-between rounded-lg border p-3">
                <span className="text-sm">{t.label}</span>
                <span className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${t.on ? "gradient-vital" : "bg-muted"}`}>
                  <span className={`inline-block size-5 transform rounded-full bg-white shadow transition ${t.on ? "translate-x-5" : "translate-x-1"}`} />
                </span>
              </label>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
