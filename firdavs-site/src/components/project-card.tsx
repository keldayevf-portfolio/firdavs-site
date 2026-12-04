import Link from "next/link";
import type { Project } from "@/lib/data";
import type { Dictionary, Lang } from "@/lib/i18n";
import { StatusBadge } from "./ui";

function Cover({ project, tall = false }: { project: Project; tall?: boolean }) {
  const initials = project.title
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  if (project.image_url) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={project.image_url}
        alt={project.title}
        loading="lazy"
        className={`w-full object-cover transition duration-500 group-hover:scale-[1.02] ${
          tall ? "h-64 sm:h-80" : "h-44"
        }`}
      />
    );
  }

  return (
    <div
      className={`relative flex w-full items-center justify-center overflow-hidden border-b border-line-soft bg-ink-2 ${
        tall ? "h-64 sm:h-80" : "h-44"
      }`}
    >
      <div
        className="absolute inset-0 opacity-[0.55]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.045) 1px, transparent 1px)",
          backgroundSize: "34px 34px",
        }}
      />
      <div className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-3xl" />
      <span className="relative font-mono text-3xl tracking-[0.3em] text-white/25">{initials}</span>
      <span className="absolute bottom-3 left-4 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-2">
        {project.category}
      </span>
    </div>
  );
}

export function ProjectCard({
  project,
  t,
  lang,
}: {
  project: Project;
  t: Dictionary;
  lang: Lang;
}) {
  return (
    <article className="card group flex h-full flex-col overflow-hidden">
      <Link href={`/projects/${project.slug}`} className="block overflow-hidden" tabIndex={-1}>
        <Cover project={project} />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex items-center justify-between gap-3">
          <StatusBadge status={project.status} t={t} />
          {project.featured === 1 && (
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent/80">
              ★ {t.ui.featured}
            </span>
          )}
        </div>
        <h3 className="text-[17px] font-semibold leading-snug">
          <Link href={`/projects/${project.slug}`} className="transition-colors hover:text-accent">
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-[13.5px] leading-relaxed text-muted">{project.tagline}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.slice(0, 3).map((tech) => (
            <span key={tech} className="chip">
              {tech}
            </span>
          ))}
          {project.tech.length > 3 && <span className="chip">+{project.tech.length - 3}</span>}
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <Link
            href={`/projects/${project.slug}`}
            className="text-[13px] font-medium text-white transition-colors hover:text-accent"
          >
            {t.ui.viewDetails} <span aria-hidden="true">→</span>
          </Link>
          <div className="flex items-center gap-3">
            {project.github_url && (
              <a
                href={project.github_url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} — ${t.ui.source}`}
                className="text-muted transition-colors hover:text-white"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                  <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38v-1.34c-2.23.48-2.7-1.07-2.7-1.07-.36-.92-.89-1.17-.89-1.17-.73-.5.06-.49.06-.49.8.06 1.23.83 1.23.83.71 1.22 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.4 7.4 0 0 1 4 0c1.53-1.03 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.28.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48v2.2c0 .21.15.46.55.38A8 8 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
                </svg>
              </a>
            )}
            {project.demo_url && (
              <a
                href={project.demo_url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} — ${t.ui.demo}`}
                className="text-muted transition-colors hover:text-white"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path
                    d="M6 3H3.5A1.5 1.5 0 0 0 2 4.5v8A1.5 1.5 0 0 0 3.5 14h8A1.5 1.5 0 0 0 13 12.5V10M10 2h4v4M14 2 7 9"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export { Cover as ProjectCover };
