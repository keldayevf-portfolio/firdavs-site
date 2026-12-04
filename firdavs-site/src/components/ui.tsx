import Link from "next/link";
import type { Dictionary } from "@/lib/i18n";

const variants: Record<string, string> = {
  completed: "border-accent/30 bg-accent/10 text-accent",
  "in-progress": "border-amber-400/25 bg-amber-400/10 text-amber-300",
  planned: "border-white/12 bg-white/[0.04] text-muted",
};

export function StatusBadge({
  status,
  t,
  dot = true,
}: {
  status: string;
  t: Dictionary;
  dot?: boolean;
}) {
  const label = (t.status as Record<string, string>)[status] ?? status;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.14em] ${
        variants[status] ?? variants.planned
      }`}
    >
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-current" />}
      {label}
    </span>
  );
}

export function CategoryBadge({ category }: { category: string }) {
  const accent: Record<string, string> = {
    web: "#7CF0C0",
    ai: "#B7A6FF",
    telegram: "#8FD3FF",
    cpp: "#FFC98B",
    python: "#9FE3FF",
    other: "#C7CDD6",
  };
  return (
    <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted">
      <span
        className="h-1.5 w-1.5 rounded-full"
        style={{ background: accent[category] ?? "#C7CDD6" }}
      />
      {category}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: { href: string; label: string };
}) {
  return (
    <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        {eyebrow && <p className="mono-label mb-3">{eyebrow}</p>}
        <h2 className="text-2xl font-semibold sm:text-[30px]">{title}</h2>
        {description && <p className="mt-3 text-[15px] leading-relaxed text-muted">{description}</p>}
      </div>
      {action && (
        <Link href={action.href} className="link-underline shrink-0 font-medium">
          {action.label}
          <span aria-hidden="true">→</span>
        </Link>
      )}
    </div>
  );
}
