import { Link, useRouterState } from "@tanstack/react-router";
import { Home, Search, Sparkles, MessagesSquare, User } from "lucide-react";

type NavItem = {
  to: "/" | "/marketplace" | "/ai" | "/chat" | "/profile";
  label: string;
  icon: typeof Home;
  accent?: boolean;
};
const ITEMS: NavItem[] = [
  { to: "/", label: "Home", icon: Home },
  { to: "/marketplace", label: "Explore", icon: Search },
  { to: "/ai", label: "AI", icon: Sparkles, accent: true },
  { to: "/chat", label: "Messages", icon: MessagesSquare },
  { to: "/profile", label: "Profile", icon: User },
];

export function BottomNav() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <nav className="lg:hidden fixed bottom-0 inset-x-0 z-40 glass border-t border-border/60 pb-[env(safe-area-inset-bottom)]">
      <ul className="grid grid-cols-5">
        {ITEMS.map(({ to, label, icon: Icon, accent }) => {
          const active = pathname === to;
          return (
            <li key={to}>
              <Link
                to={to}
                className={[
                  "flex flex-col items-center justify-center gap-0.5 py-2 text-[10px] font-medium transition",
                  active ? "text-brand-orange" : "text-muted-foreground hover:text-foreground",
                ].join(" ")}
              >
                {accent ? (
                  <span className="grid place-items-center size-9 -mt-3 rounded-full gradient-sunrise text-white shadow-glow-orange">
                    <Icon className="size-4" />
                  </span>
                ) : (
                  <Icon className="size-5" />
                )}
                <span>{label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
