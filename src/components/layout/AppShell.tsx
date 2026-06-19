import { Link, Outlet, useRouterState } from "@tanstack/react-router";
import {
  Search, Bell, MessageCircle, Home, MessagesSquare, Users, Heart, Shield,
  Palette, Sparkles, GraduationCap, Film, Trophy, Gamepad2, ShoppingBag,
  Wallet, Menu, X, LogIn, LogOut, Newspaper, Music, Image as ImageIcon,
  Building2, BarChart3, User, Globe2,
} from "lucide-react";
import { useState } from "react";
import logoAsset from "@/assets/orbixa-logo.png.asset.json";
import founderAsset from "@/assets/nirupadi-profile.png.asset.json";
import { useAuth } from "@/hooks/use-auth";
import { FloatingAI } from "./FloatingAI";
import { BottomNav } from "./BottomNav";
import { ThemeToggle } from "./ThemeToggle";

const NAV: { to: string; label: string; icon: React.ComponentType<{ className?: string }>; tint: string }[] = [
  { to: "/", label: "Home", icon: Home, tint: "text-brand-orange" },
  { to: "/universe", label: "My Universe", icon: Globe2, tint: "text-brand-pink" },
  { to: "/chat", label: "Chat", icon: MessagesSquare, tint: "text-brand-green" },
  { to: "/followers", label: "Friends", icon: Users, tint: "text-brand-pink" },
  { to: "/following", label: "Followers", icon: Heart, tint: "text-brand-red" },
  { to: "/movies", label: "Movies", icon: Film, tint: "text-brand-red" },
  { to: "/sports", label: "Sports", icon: Trophy, tint: "text-brand-orange" },
  { to: "/gaming", label: "Gaming", icon: Gamepad2, tint: "text-brand-pink" },
  { to: "/education", label: "Education", icon: GraduationCap, tint: "text-brand-green" },
  { to: "/ai", label: "OrbixAI", icon: Sparkles, tint: "text-brand-pink" },
  { to: "/marketplace", label: "Marketplace", icon: ShoppingBag, tint: "text-brand-orange" },
  { to: "/pay", label: "Orbixa Pay", icon: Wallet, tint: "text-brand-green" },
  { to: "/news", label: "News", icon: Newspaper, tint: "text-brand-orange" },
  { to: "/music", label: "Music", icon: Music, tint: "text-brand-pink" },
  { to: "/photos", label: "Photos", icon: ImageIcon, tint: "text-brand-green" },
  { to: "/business", label: "Business Hub", icon: Building2, tint: "text-brand-orange" },
  { to: "/analytics", label: "Analytics", icon: BarChart3, tint: "text-brand-pink" },
  { to: "/trust", label: "Trust Center", icon: Shield, tint: "text-brand-green" },
  { to: "/studio", label: "Creator Studio", icon: Palette, tint: "text-brand-orange" },
  { to: "/profile", label: "Profile", icon: User, tint: "text-brand-red" },
];

export function OrbixaLogo({ size = 36, withText = true }: { size?: number; withText?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-2.5">
      <img src={logoAsset.url} alt="ORBIXA" style={{ width: size, height: size }} className="rounded-lg object-cover" />
      {withText && (
        <span className="text-lg font-bold tracking-tight text-gradient-sunrise">ORBIXA</span>
      )}
    </Link>
  );
}

function TopBar({ onMenu }: { onMenu: () => void }) {
  const { user, signOut } = useAuth();
  return (
    <header className="sticky top-0 z-40 glass border-b border-border/60">
      <div className="flex h-16 items-center gap-3 px-4 lg:px-6">
        <button onClick={onMenu} className="lg:hidden rounded-md p-2 hover:bg-muted" aria-label="Menu">
          <Menu className="size-5" />
        </button>
        <div className="lg:hidden"><OrbixaLogo size={28} /></div>

        <div className="ml-auto flex flex-1 max-w-xl items-center gap-2 rounded-full bg-muted px-4 py-2 text-sm">
          <Search className="size-4 text-muted-foreground" />
          <input
            placeholder="Search creators, movies, products, matches…"
            className="flex-1 bg-transparent outline-none placeholder:text-muted-foreground"
          />
          <kbd className="hidden sm:inline rounded bg-background px-1.5 py-0.5 text-[10px] text-muted-foreground">⌘K</kbd>
        </div>

        <ThemeToggle />
        <button className="relative rounded-full p-2 hover:bg-muted" aria-label="Messages">
          <MessageCircle className="size-5" />
          <span className="absolute top-1 right-1 size-2 rounded-full bg-brand-pink" />
        </button>
        <button className="relative rounded-full p-2 hover:bg-muted" aria-label="Notifications">
          <Bell className="size-5" />
          <span className="absolute top-1 right-1 size-2 rounded-full bg-brand-red" />
        </button>
        {user ? (
          <div className="flex items-center gap-2">
            <img
              src={user.user_metadata?.avatar_url || founderAsset.url}
              alt={user.user_metadata?.display_name || user.email || "Profile"}
              className="size-9 rounded-full object-cover ring-2 ring-brand-orange/60"
            />
            <button
              onClick={() => signOut()}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold text-muted-foreground hover:bg-muted hover:text-foreground"
              title="Sign out"
            >
              <LogOut className="size-3.5" /> Sign out
            </button>
          </div>
        ) : (
          <Link
            to="/auth"
            className="inline-flex items-center gap-1.5 rounded-full gradient-sunrise px-4 py-2 text-xs font-semibold text-white shadow-glow-orange"
          >
            <LogIn className="size-3.5" /> Sign in
          </Link>
        )}
      </div>
    </header>
  );
}

function SidebarBody({ onNav }: { onNav?: () => void }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <div className="flex h-full flex-col">
      <div className="hidden lg:flex items-center px-5 h-16 border-b border-sidebar-border">
        <OrbixaLogo size={32} />
      </div>
      <nav className="flex-1 overflow-y-auto scrollbar-none p-3 space-y-1">
        {NAV.map(({ to, label, icon: Icon, tint }) => {
          const active = pathname === to || (to !== "/" && pathname.startsWith(to));
          return (
            <Link
              key={to}
              to={to}
              onClick={onNav}
              className={[
                "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition",
                active
                  ? "bg-white/10 text-white shadow-glow-orange"
                  : "text-sidebar-foreground/80 hover:bg-white/5 hover:text-white",
              ].join(" ")}
            >
              <span className={["flex size-8 items-center justify-center rounded-lg bg-white/5", tint].join(" ")}>
                <Icon className="size-4" />
              </span>
              {label}
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t border-sidebar-border">
        <div className="rounded-xl gradient-sunrise p-4 text-white">
          <div className="text-xs font-semibold uppercase tracking-wider opacity-90">ORBIXA Premium</div>
          <div className="mt-1 text-sm">Unlimited movies, sports & AI.</div>
          <button className="mt-3 w-full rounded-lg bg-white/95 px-3 py-2 text-xs font-semibold text-brand-navy hover:bg-white">
            Upgrade
          </button>
        </div>
      </div>
    </div>
  );
}

export function AppShell() {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="flex">
        {/* Desktop sidebar */}
        <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen bg-sidebar text-sidebar-foreground">
          <SidebarBody />
        </aside>

        {/* Mobile drawer */}
        {open && (
          <div className="lg:hidden fixed inset-0 z-50">
            <div className="absolute inset-0 bg-black/60" onClick={() => setOpen(false)} />
            <aside className="absolute inset-y-0 left-0 w-72 bg-sidebar text-sidebar-foreground shadow-2xl">
              <div className="flex items-center justify-between px-4 h-16 border-b border-sidebar-border">
                <OrbixaLogo size={28} />
                <button onClick={() => setOpen(false)} className="rounded-md p-2 hover:bg-white/10">
                  <X className="size-5" />
                </button>
              </div>
              <SidebarBody onNav={() => setOpen(false)} />
            </aside>
          </div>
        )}

        <div className="flex-1 min-w-0">
          <TopBar onMenu={() => setOpen(true)} />
          <main className="px-4 lg:px-6 py-6 pb-24 lg:pb-6 max-w-[1500px] mx-auto animate-fade-in">
            <Outlet />
          </main>
        </div>
      </div>
      <FloatingAI />
      <BottomNav />
    </div>
  );
}
