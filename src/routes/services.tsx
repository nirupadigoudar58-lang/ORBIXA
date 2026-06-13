import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/ui/PageHeader";
import { DIGITAL_SERVICES } from "@/data/mock";
import { Landmark, ArrowRight, FileText } from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({ meta: [{ title: "Digital Services · ORBIXA" }, { name: "description", content: "Aadhaar, PAN, passport, bills and government services in one tap." }] }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="DigiOrbixa" title="Digital Services" description="Everything official — documents, bills, health and tax — securely in one place." tone="gradient-flame" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {DIGITAL_SERVICES.map((s) => (
          <button key={s.name} className={`group rounded-2xl text-white p-5 text-left shadow-soft hover:-translate-y-0.5 transition relative overflow-hidden ${s.color}`}>
            <Landmark className="size-7" />
            <div className="mt-3 text-lg font-bold">{s.name}</div>
            <div className="text-sm text-white/85">{s.desc}</div>
            <ArrowRight className="absolute bottom-5 right-5 size-5 opacity-70 group-hover:translate-x-1 transition" />
          </button>
        ))}
      </div>

      <section className="rounded-2xl border bg-card p-5">
        <h3 className="font-semibold flex items-center gap-2 mb-3"><FileText className="size-4" /> Your documents</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {["Aadhaar","PAN","Driving Licence","Passport"].map((d) => (
            <div key={d} className="rounded-xl border p-4">
              <div className="text-xs text-muted-foreground">Verified</div>
              <div className="font-semibold">{d}</div>
              <button className="mt-2 text-xs text-brand-orange font-semibold">View →</button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
