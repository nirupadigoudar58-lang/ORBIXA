import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/ui/PageHeader";
import { TRANSACTIONS } from "@/data/mock";
import { Send, QrCode, Building2, Smartphone, Receipt, Zap, ArrowUpRight, ArrowDownLeft, Plus } from "lucide-react";

export const Route = createFileRoute("/pay")({
  head: () => ({ meta: [{ title: "Orbixa Pay · ORBIXA" }, { name: "description", content: "Send money, scan QR, pay bills and manage your wallet on ORBIXA Pay." }] }),
  component: PayPage,
});

const ACTIONS = [
  { icon: Send, label: "Send Money", tone: "gradient-sunrise" },
  { icon: QrCode, label: "Scan & Pay", tone: "gradient-vital" },
  { icon: Building2, label: "Bank Transfer", tone: "gradient-cosmic" },
  { icon: Smartphone, label: "Recharge", tone: "gradient-flame" },
  { icon: Receipt, label: "Bills", tone: "gradient-sunrise" },
  { icon: Zap, label: "Fastag", tone: "gradient-vital" },
];

function PayPage() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Wallet & Payments" title="Orbixa Pay" description="UPI, cards and wallet — one tap, zero friction." tone="gradient-vital" />

      <section className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-5">
        <div className="rounded-3xl gradient-cosmic text-white p-6 shadow-glow-pink relative overflow-hidden">
          <div className="absolute -right-10 -top-10 size-44 rounded-full bg-brand-orange/30 blur-3xl" />
          <div className="text-xs uppercase tracking-wider text-white/70">Wallet balance</div>
          <div className="mt-1 text-4xl font-bold">₹48,920.00</div>
          <div className="mt-1 text-xs text-white/70">UPI · you@orbixapay</div>
          <div className="mt-6 flex gap-3">
            <button className="rounded-full bg-white text-brand-navy px-4 py-2 text-sm font-semibold inline-flex items-center gap-1.5"><Plus className="size-4" /> Add Money</button>
            <button className="rounded-full bg-white/15 border border-white/30 px-4 py-2 text-sm">Statements</button>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {ACTIONS.map((a) => (
            <button key={a.label} className="rounded-2xl border bg-card p-4 hover:-translate-y-0.5 transition flex flex-col items-center gap-2 text-center">
              <span className={`grid place-items-center size-12 rounded-xl ${a.tone} text-white`}><a.icon className="size-5" /></span>
              <span className="text-xs font-semibold">{a.label}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border bg-card p-5">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold">Recent transactions</h3>
          <button className="text-xs text-muted-foreground hover:text-foreground">See all</button>
        </div>
        <ul className="divide-y">
          {TRANSACTIONS.map((t, i) => (
            <li key={i} className="flex items-center gap-3 py-3">
              <span className={`grid place-items-center size-10 rounded-full ${t.dir === "in" ? "bg-brand-green/15 text-brand-green" : "bg-brand-red/15 text-brand-red"}`}>
                {t.dir === "in" ? <ArrowDownLeft className="size-4" /> : <ArrowUpRight className="size-4" />}
              </span>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold truncate">{t.who}</div>
                <div className="text-xs text-muted-foreground">{t.note} · {t.time} ago</div>
              </div>
              <div className={`text-sm font-bold ${t.dir === "in" ? "text-brand-green" : ""}`}>
                {t.dir === "in" ? "+" : "−"}₹{t.amount.toLocaleString()}
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
