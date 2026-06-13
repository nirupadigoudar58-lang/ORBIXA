import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/ui/PageHeader";
import { COURSES } from "@/data/mock";
import { Clock, PlayCircle, Award, Search } from "lucide-react";

export const Route = createFileRoute("/education")({
  head: () => ({ meta: [{ title: "Education · ORBIXA" }, { name: "description", content: "Live classes, on-demand courses and certifications on ORBIXA." }] }),
  component: EducationPage,
});

const CATEGORIES = ["All","Tech","Business","Design","Finance","Sports","Creative","Languages"];

function EducationPage() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Learn anything" title="Education Hub" description="World-class courses, live cohorts and skill paths — taught by top creators."
        tone="gradient-vital"
        actions={<div className="flex items-center gap-2 rounded-full bg-white/20 backdrop-blur px-3 py-2 text-sm w-72"><Search className="size-4" /><input placeholder="Search courses…" className="flex-1 bg-transparent outline-none placeholder:text-white/70" /></div>} />

      <div className="flex gap-2 overflow-x-auto scrollbar-none">
        {CATEGORIES.map((c, i) => (
          <button key={c} className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-medium border ${i === 0 ? "gradient-sunrise text-white border-transparent" : "hover:bg-muted"}`}>{c}</button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {COURSES.map((c) => (
          <article key={c.title} className="rounded-2xl overflow-hidden border bg-card shadow-soft hover:-translate-y-0.5 transition">
            <div className="relative">
              <img src={c.img} alt={c.title} className="w-full h-44 object-cover" />
              <span className="absolute top-3 left-3 rounded-full bg-black/60 backdrop-blur text-white text-[11px] px-2 py-1">{c.level}</span>
              <button className="absolute inset-0 grid place-items-center opacity-0 hover:opacity-100 transition bg-black/40 text-white">
                <PlayCircle className="size-12" />
              </button>
            </div>
            <div className="p-4">
              <h3 className="font-semibold leading-snug">{c.title}</h3>
              <p className="text-xs text-muted-foreground mt-0.5">by {c.teacher}</p>
              <div className="mt-3 flex items-center gap-3 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1"><PlayCircle className="size-3.5" /> {c.lessons} lessons</span>
                <span className="inline-flex items-center gap-1"><Clock className="size-3.5" /> {c.hrs}h</span>
                <span className="inline-flex items-center gap-1 text-brand-orange"><Award className="size-3.5" /> Cert</span>
              </div>
              <button className="mt-4 w-full rounded-lg gradient-sunrise text-white text-sm font-semibold py-2">Enroll free</button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
