import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/ui/PageHeader";
import { FOLLOWERS } from "@/data/mock";
import { UserPlus, Users } from "lucide-react";

export const Route = createFileRoute("/followers")({
  head: () => ({ meta: [{ title: "Followers · ORBIXA" }, { name: "description", content: "People who follow your ORBIXA universe." }] }),
  component: FollowersPage,
});

function FollowersPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Community"
        title="Followers"
        description="284,210 people follow your orbit. Grow your community, accept friend requests and discover mutuals."
        tone="gradient-sunrise"
        actions={
          <div className="flex gap-3">
            <div className="rounded-xl bg-white/15 backdrop-blur px-4 py-2 text-sm"><b>284,210</b> Followers</div>
            <div className="rounded-xl bg-white/15 backdrop-blur px-4 py-2 text-sm"><b>1,204</b> Following</div>
            <div className="rounded-xl bg-white/15 backdrop-blur px-4 py-2 text-sm"><b>42</b> Requests</div>
          </div>
        }
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {FOLLOWERS.map((f) => (
          <article key={f.handle} className="rounded-2xl border bg-card p-5 shadow-soft hover:-translate-y-0.5 transition">
            <div className="flex items-center gap-3">
              <img src={f.avatar} alt={f.name} className="size-14 rounded-full object-cover ring-2 ring-brand-orange/40" />
              <div className="min-w-0">
                <div className="font-semibold truncate">{f.name}</div>
                <div className="text-xs text-muted-foreground truncate">{f.handle}</div>
              </div>
            </div>
            <p className="mt-3 text-sm text-muted-foreground line-clamp-2">{f.bio}</p>
            <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
              <Users className="size-3.5" /> {f.mutual} mutual friends
            </div>
            <div className="mt-4 flex gap-2">
              <button className="flex-1 rounded-lg gradient-sunrise px-3 py-2 text-sm font-semibold text-white inline-flex items-center justify-center gap-1.5"><UserPlus className="size-4" /> Follow</button>
              <button className="flex-1 rounded-lg border px-3 py-2 text-sm font-medium hover:bg-muted">Message</button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
