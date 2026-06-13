import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/ui/PageHeader";
import { PRODUCTS } from "@/data/mock";
import { Star, ShoppingCart, Heart, Search, Truck, ShieldCheck, Tag } from "lucide-react";

export const Route = createFileRoute("/marketplace")({
  head: () => ({ meta: [{ title: "Marketplace · ORBIXA" }, { name: "description", content: "Shop electronics, fashion, books, sports and gaming on ORBIXA Marketplace." }] }),
  component: MarketPage,
});

const CATS = ["All","Electronics","Fashion","Books","Sports","Gaming","Home","Beauty"];

function MarketPage() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="ORBIXA Marketplace" title="Everything you love. Faster." description="Free delivery on Premium · Verified sellers · 7-day returns."
        tone="gradient-sunrise"
        actions={<div className="flex items-center gap-2 rounded-full bg-white/20 backdrop-blur px-3 py-2 text-sm w-80"><Search className="size-4" /><input placeholder="Search products, brands…" className="flex-1 bg-transparent outline-none placeholder:text-white/70" /></div>} />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
        <div className="rounded-xl glass p-4 flex items-center gap-3"><Truck className="size-5 text-brand-orange" /> Free Premium delivery</div>
        <div className="rounded-xl glass p-4 flex items-center gap-3"><ShieldCheck className="size-5 text-brand-green" /> Buyer protection</div>
        <div className="rounded-xl glass p-4 flex items-center gap-3"><Tag className="size-5 text-brand-pink" /> Lowest price guarantee</div>
        <div className="rounded-xl glass p-4 flex items-center gap-3"><Star className="size-5 text-brand-red" /> Verified reviews</div>
      </div>

      <div className="flex gap-2 overflow-x-auto scrollbar-none">
        {CATS.map((c, i) => (
          <button key={c} className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-medium border ${i === 0 ? "gradient-sunrise text-white border-transparent" : "hover:bg-muted"}`}>{c}</button>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {PRODUCTS.map((p) => {
          const off = Math.round(((p.mrp - p.price) / p.mrp) * 100);
          return (
            <article key={p.name} className="rounded-2xl border bg-card overflow-hidden shadow-soft hover:-translate-y-0.5 transition">
              <div className="relative bg-muted">
                <img src={p.img} alt={p.name} className="w-full aspect-square object-cover" />
                <span className="absolute top-3 left-3 rounded-full gradient-flame text-white text-[10px] font-semibold px-2 py-1">{p.tag}</span>
                <button className="absolute top-3 right-3 grid place-items-center size-8 rounded-full bg-white/95 hover:scale-110 transition"><Heart className="size-4 text-brand-red" /></button>
              </div>
              <div className="p-4">
                <h3 className="text-sm font-semibold line-clamp-1">{p.name}</h3>
                <div className="mt-1 flex items-center gap-1 text-xs">
                  <span className="rounded bg-brand-green/15 text-brand-green px-1.5 py-0.5 font-semibold inline-flex items-center gap-0.5"><Star className="size-3 fill-current" /> {p.rating}</span>
                  <span className="text-muted-foreground">({p.reviews.toLocaleString()})</span>
                </div>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-lg font-bold">₹{p.price.toLocaleString()}</span>
                  <span className="text-xs text-muted-foreground line-through">₹{p.mrp.toLocaleString()}</span>
                  <span className="text-xs text-brand-green font-semibold">{off}% off</span>
                </div>
                <button className="mt-3 w-full rounded-lg gradient-sunrise text-white text-sm font-semibold py-2 inline-flex items-center justify-center gap-1.5">
                  <ShoppingCart className="size-4" /> Add to cart
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
