import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary, getLang, dictionaries } from "@/lib/i18n";
import { getProjectBySlug, listRelatedProjects } from "@/lib/data";
import { renderMarkdown } from "@/lib/markdown";
import { StatusBadge, CategoryBadge } from "@/components/ui";
import { ProjectCard } from "@/components/project-card";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Not found" };
  return {
    title: project.title,
    description: project.tagline,
    openGraph: {
      title: project.title,
      description: project.tagline,
      images: project.image_url ? [project.image_url] : undefined,
    },
  };
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const { t } = await getDictionary();
  const lang = await getLang();
  const related = listRelatedProjects(project);
  const categoryLabel = (t.category as Record<string, string>)[project.category] ?? project.category;

  return (
    <article className="container-x pb-10 pt-10 sm:pt-16">
      <Link href="/projects" className="link-underline mb-8">
        <span aria-hidden="true">←</span> {t.projects.title}
      </Link>

      <header className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
        <div>
          <div className="flex flex-wrap items-center gap-4">
            <StatusBadge status={project.status} t={t} />
            <CategoryBadge category={categoryLabel} />
          </div>
          <h1 className="mt-5 text-[clamp(2.1rem,5vw,3.2rem)] font-semibold leading-[1.06]">
            {project.title}
          </h1>
          <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-muted">{project.tagline}</p>

          <div className="mt-7 flex flex-wrap gap-2">
            {project.demo_url ? (
              <a
                href={project.demo_url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary h-10 px-5 text-[13px]"
              >
                {t.ui.demo} <span aria-hidden="true">↗</span>
              </a>
            ) : (
              <span className="btn h-10 cursor-default px-5 text-[13px] text-muted-2">{t.project.noDemo}</span>
            )}
            {project.github_url ? (
              <a
                href={project.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn h-10 px-5 text-[13px]"
              >
                {t.ui.source} <span aria-hidden="true">↗</span>
              </a>
            ) : (
              <span className="btn h-10 cursor-default px-5 text-[13px] text-muted-2">
                {t.project.noGithub}
              </span>
            )}
          </div>
        </div>

        <div className="surface overflow-hidden">
          {project.image_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={project.image_url} alt={project.title} className="h-56 w-full object-cover sm:h-72" />
          ) : (
            <div className="relative flex h-56 items-center justify-center overflow-hidden bg-ink-2 sm:h-72">
              <div
                className="absolute inset-0 opacity-50"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)",
                  backgroundSize: "36px 36px",
                }}
              />
              <span className="relative font-mono text-4xl tracking-[0.3em] text-white/20">
                {project.title
                  .split(/\s+/)
                  .slice(0, 2)
                  .map((word) => word[0])
                  .join("")
                  .toUpperCase()}
              </span>
            </div>
          )}
          <dl className="divide-y divide-line-soft">
            <div className="flex items-center justify-between px-5 py-3.5">
              <dt className="mono-label">{t.project.status}</dt>
              <dd className="text-[13px] text-white">
                {(t.status as Record<string, string>)[project.status] ?? project.status}
              </dd>
            </div>
            <div className="flex items-center justify-between px-5 py-3.5">
              <dt className="mono-label">{t.ui.category}</dt>
              <dd className="text-[13px] text-white">{categoryLabel}</dd>
            </div>
            <div className="flex items-center justify-between px-5 py-3.5">
              <dt className="mono-label">Stack</dt>
              <dd className="text-[13px] text-white">{project.tech.length}</dd>
            </div>
          </dl>
        </div>
      </header>

      <div className="divider my-12" />

      <div className="grid gap-12 lg:grid-cols-[1.25fr_0.75fr]">
        <div className="space-y-12">
          <section>
            <h2 className="text-xl font-semibold">{t.project.overview}</h2>
            <div
              className="prose-custom mt-4"
              dangerouslySetInnerHTML={{ __html: renderMarkdown(project.description) }}
            />
          </section>

          {project.problem && (
            <section>
              <h2 className="text-xl font-semibold">{t.project.problem}</h2>
              <p className="mt-4 text-[15px] leading-relaxed text-muted">{project.problem}</p>
            </section>
          )}

          {project.features.length > 0 && (
            <section>
              <h2 className="text-xl font-semibold">{t.project.features}</h2>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {project.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 rounded-xl border border-line bg-panel/50 px-4 py-3 text-[13.5px] text-muted"
                  >
                    <span className="mt-[3px] text-accent" aria-hidden="true">
                      ✓
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {project.image_url && (
            <section>
              <h2 className="text-xl font-semibold">{t.project.screenshots}</h2>
              <div className="mt-4 overflow-hidden rounded-xl border border-line">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={project.image_url} alt={`${project.title} screenshot`} className="w-full" />
              </div>
            </section>
          )}
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <div className="surface p-5">
            <p className="mono-label mb-4">{t.project.stack}</p>
            <div className="flex flex-wrap gap-1.5">
              {project.tech.map((tech) => (
                <span key={tech} className="chip">
                  {tech}
                </span>
              ))}
            </div>
          </div>
          <div className="surface p-5">
            <p className="mono-label mb-3">{t.project.details}</p>
            <dl className="space-y-3 text-[13px]">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-muted">{t.ui.category}</dt>
                <dd>{categoryLabel}</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-muted">{t.project.status}</dt>
                <dd>{(t.status as Record<string, string>)[project.status] ?? project.status}</dd>
              </div>
            </dl>
          </div>
          <Link href="/contact" className="btn w-full justify-between">
            {dictionaries[lang].home.contactCta}
            <span aria-hidden="true">→</span>
          </Link>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="mt-20">
          <div className="divider mb-10" />
          <h2 className="mb-6 text-xl font-semibold">{t.project.related}</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ProjectCard key={item.id} project={item} t={t} lang={lang} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
