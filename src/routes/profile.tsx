import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { BadgeCheck, Camera, Film, ShoppingBag, GraduationCap, Gamepad2, Trophy, Wallet, Sparkles, Heart, Loader2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { supabase } from "@/integrations/supabase/client";
import founderAsset from "@/assets/nirupadi-profile.png.asset.json";

export const Route = createFileRoute("/profile")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Profile · ORBIXA" },
      { name: "description", content: "Your ORBIXA profile — edit name, bio and photo." },
    ],
  }),
  component: Profile,
});

type ProfileRow = {
  id: string;
  display_name: string | null;
  bio: string | null;
  avatar_url: string | null;
};

function Profile() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const fileRef = useRef<HTMLInputElement>(null);
  const [profile, setProfile] = useState<ProfileRow | null>(null);
  const [displayName, setDisplayName] = useState("");
  const [bio, setBio] = useState("");
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [msg, setMsg] = useState<{ kind: "ok" | "err"; text: string } | null>(null);
  const [busy, setBusy] = useState(true);

  useEffect(() => {
    if (loading) return;
    if (!user) { navigate({ to: "/auth" }); return; }
    (async () => {
      const { data, error } = await supabase.from("profiles").select("*").eq("id", user.id).maybeSingle();
      if (error) setMsg({ kind: "err", text: error.message });
      const row = (data as ProfileRow | null) ?? { id: user.id, display_name: null, bio: null, avatar_url: null };
      setProfile(row);
      setDisplayName(row.display_name ?? "");
      setBio(row.bio ?? "");
      await refreshAvatar(row.avatar_url);
      setBusy(false);
    })();
  }, [user, loading, navigate]);

  async function refreshAvatar(path: string | null | undefined) {
    if (!path) { setAvatarUrl(null); return; }
    if (path.startsWith("http")) { setAvatarUrl(path); return; }
    const { data } = await supabase.storage.from("avatars").createSignedUrl(path, 60 * 60);
    setAvatarUrl(data?.signedUrl ?? null);
  }

  async function save() {
    if (!user) return;
    setSaving(true); setMsg(null);
    const { error } = await supabase.from("profiles").upsert({
      id: user.id,
      display_name: displayName.trim() || null,
      bio: bio.trim() || null,
    });
    setSaving(false);
    setMsg(error ? { kind: "err", text: error.message } : { kind: "ok", text: "Profile updated" });
  }

  async function onPick(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file || !user) return;
    if (file.size > 5 * 1024 * 1024) { setMsg({ kind: "err", text: "Image must be under 5 MB" }); return; }
    setUploading(true); setMsg(null);
    const ext = file.name.split(".").pop() || "jpg";
    const path = `${user.id}/avatar-${Date.now()}.${ext}`;
    const { error: upErr } = await supabase.storage.from("avatars").upload(path, file, { upsert: true, contentType: file.type });
    if (upErr) { setMsg({ kind: "err", text: upErr.message }); setUploading(false); return; }
    const { error: dbErr } = await supabase.from("profiles").upsert({ id: user.id, avatar_url: path });
    if (dbErr) { setMsg({ kind: "err", text: dbErr.message }); setUploading(false); return; }
    setProfile((p) => p ? { ...p, avatar_url: path } : p);
    await refreshAvatar(path);
    setUploading(false);
    setMsg({ kind: "ok", text: "Photo updated" });
  }

  if (busy) {
    return <div className="flex items-center justify-center h-64 text-muted-foreground"><Loader2 className="size-5 animate-spin mr-2" /> Loading profile…</div>;
  }

  const photo = avatarUrl || founderAsset.url;

  return (
    <div className="space-y-6">
      <section className="relative rounded-3xl overflow-hidden shadow-soft">
        <img src="https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1600&h=500&q=80" alt="" className="w-full h-56 md:h-72 object-cover" />
      </section>

      <section className="-mt-16 px-4 md:px-8 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div className="flex items-end gap-4">
          <div className="relative">
            <div className="rounded-full p-1 gradient-sunrise animate-orbit-pulse">
              <img src={photo} alt="" className="size-28 md:size-32 rounded-full object-cover border-4 border-background" />
            </div>
            <button onClick={() => fileRef.current?.click()} disabled={uploading}
              className="absolute bottom-1 right-1 grid place-items-center size-9 rounded-full gradient-sunrise text-white shadow-glow-orange disabled:opacity-60"
              aria-label="Change photo">
              {uploading ? <Loader2 className="size-4 animate-spin" /> : <Camera className="size-4" />}
            </button>
            <input ref={fileRef} type="file" accept="image/*" hidden onChange={onPick} />
          </div>
          <div className="pb-2">
            <div className="flex items-center gap-2 text-2xl font-bold">{displayName || user?.email?.split("@")[0] || "You"} <BadgeCheck className="size-5 text-brand-orange" /></div>
            <div className="text-sm text-muted-foreground">{user?.email}</div>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border bg-card p-5 md:p-6 space-y-4 max-w-2xl">
        <h2 className="text-lg font-semibold">Edit profile</h2>
        <div>
          <label className="text-sm font-medium">Display name</label>
          <input value={displayName} onChange={(e) => setDisplayName(e.target.value)} maxLength={60}
            className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-brand-orange/40" />
        </div>
        <div>
          <label className="text-sm font-medium">Bio</label>
          <textarea value={bio} onChange={(e) => setBio(e.target.value)} maxLength={280} rows={3}
            placeholder="Tell the world about yourself…"
            className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-brand-orange/40 resize-none" />
          <div className="mt-1 text-xs text-muted-foreground text-right">{bio.length}/280</div>
        </div>
        {msg && <p className={`text-sm ${msg.kind === "ok" ? "text-brand-green" : "text-destructive"}`}>{msg.text}</p>}
        <button onClick={save} disabled={saving}
          className="rounded-full gradient-sunrise text-white text-sm font-semibold px-5 py-2 shadow-glow-orange disabled:opacity-60">
          {saving ? "Saving…" : "Save changes"}
        </button>
      </section>

      {bio && (
        <section className="rounded-2xl border bg-card p-5 max-w-2xl">
          <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">About</h3>
          <p className="mt-2 text-sm whitespace-pre-wrap">{bio}</p>
        </section>
      )}

      <div className="grid md:grid-cols-3 gap-4">
        <Link to="/movies" className="rounded-2xl border bg-card p-5 shadow-soft hover:-translate-y-0.5 transition">
          <Film className="size-5 text-brand-red" />
          <div className="mt-2 text-2xl font-bold">128</div>
          <div className="text-sm text-muted-foreground">Movies watched</div>
        </Link>
        <Link to="/education" className="rounded-2xl border bg-card p-5 shadow-soft hover:-translate-y-0.5 transition">
          <GraduationCap className="size-5 text-brand-green" />
          <div className="mt-2 text-2xl font-bold">12</div>
          <div className="text-sm text-muted-foreground">Courses completed</div>
        </Link>
        <Link to="/marketplace" className="rounded-2xl border bg-card p-5 shadow-soft hover:-translate-y-0.5 transition">
          <ShoppingBag className="size-5 text-brand-orange" />
          <div className="mt-2 text-2xl font-bold">47</div>
          <div className="text-sm text-muted-foreground">Marketplace orders</div>
        </Link>
        <Link to="/sports" className="rounded-2xl border bg-card p-5 shadow-soft hover:-translate-y-0.5 transition">
          <Trophy className="size-5 text-brand-orange" />
          <div className="mt-2 text-2xl font-bold">38</div>
          <div className="text-sm text-muted-foreground">Live matches</div>
        </Link>
        <Link to="/pay" className="rounded-2xl border bg-card p-5 shadow-soft hover:-translate-y-0.5 transition">
          <Wallet className="size-5 text-brand-green" />
          <div className="mt-2 text-2xl font-bold">₹2.4L</div>
          <div className="text-sm text-muted-foreground">Pay volume (90d)</div>
        </Link>
        <Link to="/ai" className="rounded-2xl border bg-card p-5 shadow-soft hover:-translate-y-0.5 transition">
          <Sparkles className="size-5 text-brand-pink" />
          <div className="mt-2 text-2xl font-bold">1,204</div>
          <div className="text-sm text-muted-foreground">AI tasks automated</div>
        </Link>
        <Link to="/gaming" className="rounded-2xl border bg-card p-5 shadow-soft hover:-translate-y-0.5 transition">
          <Gamepad2 className="size-5 text-brand-pink" />
          <div className="mt-2 text-2xl font-bold">Gold</div>
          <div className="text-sm text-muted-foreground">Gaming tier</div>
        </Link>
        <Link to="/photos" className="rounded-2xl border bg-card p-5 shadow-soft hover:-translate-y-0.5 transition">
          <Heart className="size-5 text-brand-red" />
          <div className="mt-2 text-2xl font-bold">3.2K</div>
          <div className="text-sm text-muted-foreground">Photo likes</div>
        </Link>
      </div>
    </div>
  );
}
