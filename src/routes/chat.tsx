import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { PageHeader } from "@/components/ui/PageHeader";
import { Search, Send, CheckCheck, Plus, Loader2, Users } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/chat")({
  ssr: false,
  head: () => ({ meta: [{ title: "Friend Chat · ORBIXA" }, { name: "description", content: "Real-time direct messages and group chats in ORBIXA." }] }),
  component: ChatPage,
});

type Conversation = {
  id: string;
  name: string | null;
  is_group: boolean;
  created_by: string;
  updated_at: string;
};

type Message = {
  id: string;
  conversation_id: string;
  sender_id: string;
  content: string;
  created_at: string;
};

type ProfileLite = { id: string; display_name: string | null; avatar_url: string | null };

function ChatPage() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [convos, setConvos] = useState<Conversation[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [profiles, setProfiles] = useState<Record<string, ProfileLite>>({});
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(true);
  const [showNew, setShowNew] = useState(false);
  const [newEmail, setNewEmail] = useState("");
  const [newError, setNewError] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (loading) return;
    if (!user) { navigate({ to: "/auth" }); return; }
    void loadConvos();
  }, [user, loading, navigate]);

  useEffect(() => {
    if (!user) return;
    const ch = supabase
      .channel(`user-chats-${user.id}`)
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "conversation_members", filter: `user_id=eq.${user.id}` },
        () => void loadConvos())
      .subscribe();
    return () => { supabase.removeChannel(ch); };
  }, [user]);

  useEffect(() => {
    if (!activeId) return;
    setMessages([]);
    void loadMessages(activeId);
    const ch = supabase
      .channel(`messages-${activeId}`)
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "messages", filter: `conversation_id=eq.${activeId}` },
        (payload) => {
          setMessages((prev) => prev.some((m) => m.id === (payload.new as Message).id) ? prev : [...prev, payload.new as Message]);
        })
      .subscribe();
    return () => { supabase.removeChannel(ch); };
  }, [activeId]);

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  async function loadConvos() {
    setBusy(true);
    const { data, error } = await supabase
      .from("conversations")
      .select("*")
      .order("updated_at", { ascending: false });
    if (!error && data) {
      setConvos(data as Conversation[]);
      if (!activeId && data.length) setActiveId((data[0] as Conversation).id);
      // load member profiles for naming 1-on-1 chats
      const ids = (data as Conversation[]).map((c) => c.id);
      if (ids.length) {
        const { data: mems } = await supabase.from("conversation_members").select("conversation_id,user_id").in("conversation_id", ids);
        const uids = Array.from(new Set((mems ?? []).map((m: { user_id: string }) => m.user_id))).filter((id) => id !== user?.id);
        if (uids.length) {
          const { data: profs } = await supabase.from("profiles").select("id,display_name,avatar_url").in("id", uids);
          const map: Record<string, ProfileLite> = {};
          (profs as ProfileLite[] | null)?.forEach((p) => { map[p.id] = p; });
          // attach member->conversation map on each convo for naming
          const byConvo: Record<string, string[]> = {};
          (mems ?? []).forEach((m: { conversation_id: string; user_id: string }) => {
            (byConvo[m.conversation_id] ||= []).push(m.user_id);
          });
          // Stash on profiles map for lookup in renderer; use special keys
          setProfiles((prev) => ({ ...prev, ...map, ...Object.fromEntries(Object.entries(byConvo).map(([cid, uids]) => [`__c__${cid}`, { id: cid, display_name: uids.join(","), avatar_url: null }])) }));
        }
      }
    }
    setBusy(false);
  }

  async function loadMessages(convoId: string) {
    const { data } = await supabase.from("messages").select("*").eq("conversation_id", convoId).order("created_at", { ascending: true }).limit(200);
    if (data) setMessages(data as Message[]);
  }

  async function send(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim() || !activeId || !user) return;
    const content = input.trim();
    setInput("");
    const { error } = await supabase.from("messages").insert({ conversation_id: activeId, sender_id: user.id, content });
    if (error) {
      setInput(content);
      alert(error.message);
    } else {
      // bump conversation order
      await supabase.from("conversations").update({ updated_at: new Date().toISOString() }).eq("id", activeId);
    }
  }

  async function startChat() {
    if (!user) return;
    setNewError(null); setCreating(true);
    try {
      const target = newEmail.trim().toLowerCase();
      if (!target) throw new Error("Enter an email");
      // Resolve target user via profiles (display_name may match email prefix on signup)
      // We can't query auth.users from client. Search profiles by id won't work. Use a fallback: look up by display_name match OR by exact match on a sub-select via SQL function. Simpler: ask for the user id, or search profiles by email-like display_name.
      // Better UX: search profiles whose display_name equals the email or its prefix.
      const prefix = target.split("@")[0];
      const { data: matches, error } = await supabase
        .from("profiles")
        .select("id,display_name,avatar_url")
        .or(`display_name.eq.${target},display_name.eq.${prefix}`)
        .limit(1);
      if (error) throw error;
      const other = (matches as ProfileLite[] | null)?.[0];
      if (!other) throw new Error("No user found with that name/email. Ask them to sign up first.");
      if (other.id === user.id) throw new Error("That's you 🙂");

      const { data: convo, error: cErr } = await supabase
        .from("conversations").insert({ created_by: user.id, is_group: false }).select().single();
      if (cErr || !convo) throw cErr ?? new Error("Failed to create chat");
      const { error: mErr } = await supabase.from("conversation_members").insert([
        { conversation_id: convo.id, user_id: user.id },
        { conversation_id: convo.id, user_id: other.id },
      ]);
      if (mErr) throw mErr;
      setShowNew(false); setNewEmail("");
      await loadConvos();
      setActiveId(convo.id);
    } catch (e) {
      setNewError(e instanceof Error ? e.message : "Failed to start chat");
    } finally {
      setCreating(false);
    }
  }

  const active = convos.find((c) => c.id === activeId) || null;
  const partnerOf = (cid: string): ProfileLite | null => {
    const stash = profiles[`__c__${cid}`];
    if (!stash?.display_name) return null;
    const otherId = stash.display_name.split(",").find((id) => id !== user?.id);
    return otherId ? profiles[otherId] ?? null : null;
  };
  const titleOf = (c: Conversation) => c.name || partnerOf(c.id)?.display_name || "Conversation";
  const avatarOf = (c: Conversation) => partnerOf(c.id)?.avatar_url || null;

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Messaging" title="Friend Chat" description="Real-time direct messages and group chats — powered by Lovable Cloud." tone="gradient-vital"
        actions={<button onClick={() => setShowNew(true)} className="inline-flex items-center gap-1.5 rounded-full bg-white/20 backdrop-blur px-4 py-2 text-sm font-semibold"><Plus className="size-4" /> New chat</button>} />

      <div className="grid grid-cols-1 md:grid-cols-[320px_1fr] gap-4 h-[68vh] rounded-2xl border bg-card overflow-hidden">
        <aside className="border-r flex flex-col">
          <div className="p-3 border-b">
            <div className="flex items-center gap-2 rounded-full bg-muted px-3 py-2 text-sm">
              <Search className="size-4 text-muted-foreground" />
              <input placeholder="Search chats…" className="flex-1 bg-transparent outline-none" />
            </div>
          </div>
          <ul className="flex-1 overflow-y-auto">
            {busy && <li className="p-6 text-center text-sm text-muted-foreground"><Loader2 className="size-4 animate-spin inline mr-2" /> Loading…</li>}
            {!busy && convos.length === 0 && (
              <li className="p-6 text-center text-sm text-muted-foreground">
                No chats yet.<br />
                <button onClick={() => setShowNew(true)} className="mt-3 inline-flex items-center gap-1.5 rounded-full gradient-sunrise text-white px-3 py-1.5 text-xs font-semibold"><Plus className="size-3" /> Start one</button>
              </li>
            )}
            {convos.map((c) => {
              const avatar = avatarOf(c);
              return (
                <li key={c.id}>
                  <button onClick={() => setActiveId(c.id)} className={`w-full flex items-center gap-3 p-3 hover:bg-muted text-left ${c.id === activeId ? "bg-muted" : ""}`}>
                    {avatar ? <img src={avatar} alt="" className="size-11 rounded-full object-cover" />
                      : <div className="size-11 rounded-full grid place-items-center bg-gradient-to-br from-brand-orange to-brand-pink text-white font-semibold">{(titleOf(c)[0] || "?").toUpperCase()}</div>}
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold truncate">{titleOf(c)}</div>
                      <div className="text-xs text-muted-foreground truncate">{c.is_group ? "Group" : "Direct message"}</div>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>

        <section className="flex flex-col">
          {!active && (
            <div className="flex-1 grid place-items-center text-sm text-muted-foreground">
              {convos.length ? "Select a chat" : "Start a chat to begin messaging"}
            </div>
          )}
          {active && (
            <>
              <header className="flex items-center gap-3 p-4 border-b">
                {avatarOf(active) ? <img src={avatarOf(active)!} alt="" className="size-10 rounded-full object-cover" />
                  : <div className="size-10 rounded-full grid place-items-center gradient-sunrise text-white font-semibold"><Users className="size-4" /></div>}
                <div className="flex-1">
                  <div className="text-sm font-semibold">{titleOf(active)}</div>
                  <div className="text-xs text-muted-foreground">{active.is_group ? "Group" : "Direct message"}</div>
                </div>
              </header>
              <div ref={scroller} className="flex-1 overflow-y-auto p-4 space-y-3 bg-muted/30">
                {messages.length === 0 && <div className="text-center text-xs text-muted-foreground py-8">No messages yet — say hi 👋</div>}
                {messages.map((m) => {
                  const mine = m.sender_id === user?.id;
                  return (
                    <div key={m.id} className={`flex ${mine ? "justify-end" : "justify-start"}`}>
                      <div className={`max-w-xs md:max-w-md rounded-2xl px-4 py-2 text-sm shadow-soft ${mine ? "gradient-sunrise text-white rounded-br-sm" : "bg-card rounded-bl-sm"}`}>
                        <div className="whitespace-pre-wrap">{m.content}</div>
                        <div className={`mt-1 flex items-center gap-1 text-[10px] ${mine ? "text-white/95 justify-end" : "text-muted-foreground"}`}>
                          {new Date(m.created_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })} {mine && <CheckCheck className="size-3" />}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
              <form onSubmit={send} className="p-3 border-t flex items-center gap-2">
                <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Message" className="flex-1 rounded-full bg-muted px-4 py-2 text-sm outline-none" />
                <button type="submit" disabled={!input.trim()} className="rounded-full gradient-sunrise p-2.5 text-white shadow-glow-orange disabled:opacity-60"><Send className="size-4" /></button>
              </form>
            </>
          )}
        </section>
      </div>

      {showNew && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 px-4" onClick={() => setShowNew(false)}>
          <div className="w-full max-w-md rounded-2xl bg-card border p-6" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-lg font-semibold">Start a new chat</h3>
            <p className="mt-1 text-sm text-muted-foreground">Enter the email of someone who has signed up to ORBIXA.</p>
            <input value={newEmail} onChange={(e) => setNewEmail(e.target.value)} placeholder="friend@example.com" type="email"
              className="mt-4 w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-brand-orange/40" />
            {newError && <p className="mt-2 text-sm text-destructive">{newError}</p>}
            <div className="mt-4 flex justify-end gap-2">
              <button onClick={() => setShowNew(false)} className="rounded-md px-4 py-2 text-sm font-medium hover:bg-muted">Cancel</button>
              <button onClick={startChat} disabled={creating} className="rounded-md gradient-sunrise px-4 py-2 text-sm font-semibold text-white shadow-glow-orange disabled:opacity-60">
                {creating ? "Starting…" : "Start chat"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
