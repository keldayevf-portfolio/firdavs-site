"use client";

import { useMemo, useState } from "react";
import type { Project } from "@/lib/data";
import type { Dictionary } from "@/lib/i18n";
import { ProjectCard } from "./project-card";
import { Reveal } from "./reveal";

const CATEGORIES = ["all", "web", "ai", "telegram", "cpp", "python", "other"] as const;

export function ProjectsExplorer({ projects, t }: { projects: Project[]; t: Dictionary }) {
  const [category, setCategory] = useState<string>("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory = category === "all" || project.category === category;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        project.title.toLowerCase().includes(q) ||
        project.tagline.toLowerCase().includes(q) ||
        project.tech.join(" ").toLowerCase().includes(q)
      );
    });
  }, [projects, category, query]);

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setCategory(value)}
              aria-pressed={category === value}
              className={`rounded-full border px-3.5 py-1.5 text-[12.5px] transition ${
                category === value
                  ? "border-accent/40 bg-accent/12 text-accent"
                  : "border-line bg-white/[0.02] text-muted hover:border-white/20 hover:text-white"
              }`}
            >
              {value === "all" ? t.ui.all : (t.category as Record<string, string>)[value]}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <svg
            width="15"
            height="15"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-2"
          >
            <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.4" />
            <path d="m10.5 10.5 3 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t.projects.searchPlaceholder}
            aria-label={t.ui.search}
            className="input h-[38px] py-0 pl-9 text-[13px]"
          />
        </div>
      </div>

      <p className="mono-label mb-5">
        {filtered.length} {filtered.length === 1 ? t.projects.countOne : t.projects.countMany}
      </p>

      {filtered.length === 0 ? (
        <div className="surface flex flex-col items-center gap-3 px-6 py-20 text-center">
          <p className="text-lg font-medium text-white">{t.projects.emptyTitle}</p>
          <p className="max-w-sm text-sm text-muted">{t.projects.emptyHint}</p>
          <button
            type="button"
            onClick={() => {
              setCategory("all");
              setQuery("");
            }}
            className="btn mt-2 h-9 px-4 text-[13px]"
          >
            {t.ui.clear}
          </button>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, index) => (
            <Reveal key={project.id} delay={Math.min(index * 60, 240)}>
              <ProjectCard project={project} t={t} lang="en" />
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
