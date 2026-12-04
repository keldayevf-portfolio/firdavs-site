import type { Metadata } from "next";
import Link from "next/link";
import { getDictionary } from "@/lib/i18n";
import { getSettings, listMilestones, listProjects, listTechnologies } from "@/lib/data";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDictionary();
  return { title: t.resume.title, description: t.resume.sub };
}

export default async function ResumePage() {
  const { t } = await getDictionary();
  const settings = getSettings();
  const technologies = listTechnologies();
  const projects = listProjects().slice(0, 4);
  const milestones = listMilestones();

  return (
    <div className="container-x pb-10 pt-14 sm:pt-20">
      <header className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <p className="mono-label mb-4">{`05 — ${t.eyebrow.resume}`}</p>
          <h1 className="text-[clamp(2.2rem,5vw,3.4rem)] font-semibold leading-[1.05]">
            {t.resume.title}
          </h1>
          <p className="mt-3 text-[15px] text-muted">{t.resume.sub}</p>
        </div>
        {settings.cv_url ? (
          <a
            href={`${settings.cv_url}?download=1`}
            className="btn btn-primary h-11 shrink-0 px-5"
            download
          >
            <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M8 2v8m0 0 3-3M8 10 5 7M3 12.5h10"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {t.resume.download}
          </a>
        ) : (
          <span className="rounded-full border border-line px-4 py-2 text-[12px] text-muted-2">
            {t.resume.noCv}
          </span>
        )}
      </header>

      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-6">
          <section className="surface p-6">
            <p className="mono-label mb-4">{t.resume.education}</p>
            <p className="text-[15px] font-medium text-white">{t.resume.educationValue}</p>
            <p className="mt-2 text-[13px] leading-relaxed text-muted">{t.resume.educationNote}</p>
          </section>

          <section className="surface p-6">
            <p className="mono-label mb-4">{t.resume.skills}</p>
            <div className="space-y-3">
              {technologies.map((tech) => (
                <div key={tech.id} className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-[12.5px] text-white">{tech.name}</p>
                    <p className="mt-0.5 text-[11.5px] text-muted">{tech.note}</p>
                  </div>
                  <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-2">
                    {tech.level}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section className="surface p-6">
            <p className="mono-label mb-4">{t.resume.interests}</p>
            <ul className="space-y-2 text-[13px] text-muted">
              {t.about.interests.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="text-accent">—</span>
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section className="surface p-6">
            <p className="mono-label mb-4">{t.resume.contact}</p>
            <ul className="space-y-2.5 text-[13px]">
              {settings.email && (
                <li>
                  <a href={`mailto:${settings.email}`} className="text-muted hover:text-white">
                    {settings.email}
                  </a>
                </li>
              )}
              {settings.telegram && (
                <li>
                  <a href={settings.telegram} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-white">
                    Telegram ↗
                  </a>
                </li>
              )}
              {settings.github && (
                <li>
                  <a href={settings.github} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-white">
                    GitHub ↗
                  </a>
                </li>
              )}
              {settings.linkedin && (
                <li>
                  <a href={settings.linkedin} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-white">
                    LinkedIn ↗
                  </a>
                </li>
              )}
              {settings.location && <li className="text-muted">{settings.location}</li>}
            </ul>
          </section>
        </div>

        <div className="space-y-6">
          <section className="surface p-6">
            <p className="mono-label mb-5">{t.resume.selected}</p>
            <ul className="divide-y divide-line-soft">
              {projects.map((project) => (
                <li key={project.id} className="flex items-start justify-between gap-4 py-4 first:pt-0 last:pb-0">
                  <div>
                    <Link
                      href={`/projects/${project.slug}`}
                      className="text-[14px] font-medium text-white transition-colors hover:text-accent"
                    >
                      {project.title}
                    </Link>
                    <p className="mt-1 text-[12.5px] leading-relaxed text-muted">{project.tagline}</p>
                    <p className="mt-1.5 font-mono text-[10.5px] text-muted-2">
                      {project.tech.join(" · ")}
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.12em] text-accent/80">
                    {(t.status as Record<string, string>)[project.status] ?? project.status}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section className="surface p-6">
            <p className="mono-label mb-5">{t.timeline.title}</p>
            <ol className="space-y-4">
              {milestones.map((milestone) => (
                <li key={milestone.id} className="grid grid-cols-[56px_1fr] gap-4">
                  <span className="font-mono text-[11px] tracking-[0.1em] text-accent">{milestone.period}</span>
                  <div>
                    <p className="text-[13px] font-medium text-white">{milestone.title}</p>
                    <p className="mt-0.5 text-[12px] leading-relaxed text-muted">{milestone.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <p className="px-1 text-[11.5px] leading-relaxed text-muted-2">{t.resume.note}</p>
        </div>
      </div>
    </div>
  );
}
