import type { ReactNode } from "react";

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
  tone = "gradient-sunrise",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
  tone?: "gradient-sunrise" | "gradient-vital" | "gradient-flame" | "gradient-cosmic";
}) {
  return (
    <header className={`relative overflow-hidden rounded-3xl ${tone} text-white p-6 md:p-8 shadow-glow-orange`}>
      <div className="absolute -right-12 -top-12 size-56 rounded-full bg-white/15 blur-3xl" />
      <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          {eyebrow && (
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-white/80">{eyebrow}</div>
          )}
          <h1 className="mt-1 text-2xl md:text-4xl font-bold tracking-tight">{title}</h1>
          {description && <p className="mt-2 max-w-2xl text-sm md:text-base text-white/85">{description}</p>}
        </div>
        {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
      </div>
    </header>
  );
}
