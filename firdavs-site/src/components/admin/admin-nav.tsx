"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function AdminNav({
  labels,
}: {
  labels: Record<string, string>;
}) {
  const pathname = usePathname();
  const items = [
    { key: "dashboard", href: "/admin" },
    { key: "projects", href: "/admin/projects" },
    { key: "articles", href: "/admin/articles" },
    { key: "experiments", href: "/admin/experiments" },
    { key: "technologies", href: "/admin/technologies" },
    { key: "milestones", href: "/admin/milestones" },
    { key: "messages", href: "/admin/messages" },
    { key: "settings", href: "/admin/settings" },
  ];

  return (
    <nav className="lg:sticky lg:top-24 lg:self-start" aria-label="Admin">
      <ul className="flex gap-1.5 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
        {items.map((item) => {
          const active =
            item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);
          return (
            <li key={item.key} className="shrink-0">
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`flex items-center justify-between gap-3 whitespace-nowrap rounded-lg px-3 py-2 text-[13px] transition ${
                  active
                    ? "bg-white/[0.06] text-white"
                    : "text-muted hover:bg-white/[0.03] hover:text-white"
                }`}
              >
                {labels[item.key]}
                {active && <span className="h-1 w-1 rounded-full bg-accent" />}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
