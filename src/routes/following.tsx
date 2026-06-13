import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/ui/PageHeader";
import { FOLLOWERS } from "@/data/mock";
import { Heart } from "lucide-react";

export const Route = createFileRoute("/following")({
  head: () => ({ meta: [{ title: "Following · ORBIXA" }, { name: "description", content: "Creators and friends you follow on ORBIXA." }] }),
  component: FollowingPage,
});

function FollowingPage() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Your Network" title="Following" description="The creators, friends and brands lighting up your feed." tone="gradient-flame" />
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {FOLLOWERS.slice().reverse().map((f) => (
          <article key={f.handle} className="rounded-2xl border bg-card overflow-hidden shadow-soft hover:-translate-y-0.5 transition">
            <div className="h-20 gradient-cosmic" />
            <div className="px-4 pb-4 -mt-8">
              <img src={f.avatar} alt={f.name} className="size-16 rounded-full object-cover ring-4 ring-card" />
              <div className="mt-2 font-semibold truncate">{f.name}</div>
              <div className="text-xs text-muted-foreground truncate">{f.handle}</div>
              <p className="mt-1 text-xs text-muted-foreground line-clamp-2">{f.bio}</p>
              <button className="mt-3 w-full rounded-lg border px-3 py-1.5 text-xs font-semibold inline-flex items-center justify-center gap-1.5 hover:bg-muted">
                <Heart className="size-3.5 text-brand-red" /> Following
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
