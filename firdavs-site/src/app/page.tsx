import Link from "next/link";
import { getDictionary } from "@/lib/i18n";
import { listArticles, listFeaturedProjects, listMilestones, listTechnologies } from "@/lib/data";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { SectionHeading, StatusBadge, CategoryBadge } from "@/components/ui";
import { Logo } from "@/components/logo";

export default async function HomePage() {
  const { lang, t } = await getDictionary();
  const featured = listFeaturedProjects(3);
  const technologies = listTechnologies().slice(0, 8);
  const milestones = listMilestones();
  const articles = listArticles({ limit: 3 });

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="bg-aura" aria-hidden="true" />
        <div className="bg-grid" aria-hidden="true" />
        <div className="container-x relative z-10 grid gap-14 pb-20 pt-16 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:pb-28 lg:pt-24">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-3 py-1.5">
              <span className="dot-live h-1.5 w-1.5 rounded-full bg-accent" />
              <span className="font-mono text-[11px] tracking-[0.14em] text-muted">{t.home.badge}</span>
            </div>

            <h1 className="mt-7 text-[clamp(2.6rem,7vw,4.6rem)] font-semibold leading-[1.02] tracking-[-0.045em]">
              {t.home.headline.lead} <br className="hidden sm:block" />
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-accent via-[#A8F5D6] to-[#7CF0C0] bg-clip-text text-transparent">
                  {t.home.headline.accent}
                </span>
                <span className="absolute inset-x-0 -bottom-1 h-px bg-gradient-to-r from-accent/70 to-transparent" />
              </span>
              .
            </h1>

            <p className="mt-7 max-w-xl text-[15px] font-medium text-white/85">{t.home.role}</p>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted">{t.home.intro}</p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link href="/projects" className="btn btn-primary h-11 px-6">
                {t.home.ctaProjects}
                <span aria-hidden="true">→</span>
              </Link>
              <Link href="/about" className="btn h-11 px-6">
                {t.home.ctaAbout}
              </Link>
            </div>

            <dl className="mt-12 grid max-w-xl grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3">
              {t.home.now.map((item) => (
                <div key={item.k} className="bg-ink/80 px-4 py-3.5">
                  <dt className="mono-label">{item.k}</dt>
                  <dd className="mt-1.5 text-[13px] text-white/85">{item.v}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Hero visual */}
          <div className="relative">
            <div className="pointer-events-none absolute -inset-10 rounded-full bg-accent/[0.06] blur-3xl" />
            <div className="relative overflow-hidden rounded-2xl border border-line bg-panel/80 shadow-[0_40px_120px_-60px_rgba(124,240,192,0.35)] backdrop-blur-sm">
              <div className="flex items-center gap-2 border-b border-line-soft px-4 py-3">
                <span className="h-2 w-2 rounded-full bg-white/15" />
                <span className="h-2 w-2 rounded-full bg-white/15" />
                <span className="h-2 w-2 rounded-full bg-accent/60" />
                <span className="ml-2 font-mono text-[10.5px] tracking-wide text-muted-2">
                  ~/firdavs — zsh
                </span>
              </div>
              <div className="space-y-2.5 p-5 font-mono text-[12.5px] leading-relaxed">
                <p className="text-muted-2">
                  <span className="text-accent">❯</span> whoami
                </p>
                <p className="text-white">firdavs — software engineering student</p>
                <p className="text-muted-2">
                  <span className="text-accent">❯</span> stack --current
                </p>
                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  {["TypeScript", "Next.js", "Python", "C++", "SQL"].map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-line bg-white/[0.03] px-2 py-1 text-[11px] text-muted"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <p className="pt-1 text-muted-2">
                  <span className="text-accent">❯</span> cat focus.txt
                </p>
                <p className="text-white/85">
                  Ship small, learn deeply, <br />
                  document everything.
                </p>
                <p className="pt-1 text-muted-2">
                  <span className="text-accent">❯</span> <span className="animate-pulse">▊</span>
                </p>
              </div>
              <div className="flex items-center justify-between border-t border-line-soft px-4 py-3">
                <div className="flex items-center gap-2">
                  <Logo size={22} />
                  <span className="font-mono text-[10.5px] tracking-[0.18em] text-muted-2">
                    FIRDAVS.DEV
                  </span>
                </div>
                <span className="font-mono text-[10.5px] text-muted-2">v1.0</span>
              </div>
            </div>

            <div className="absolute -bottom-5 -left-5 hidden rounded-xl border border-line bg-ink/90 px-4 py-3 backdrop-blur sm:block">
              <p className="mono-label">Currently</p>
              <p className="mt-1 text-[12.5px] text-white/85">{t.home.now[0]?.v}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured projects */}
      <section className="container-x py-16 sm:py-20">
        <Reveal>
          <SectionHeading
            eyebrow={`01 — ${t.eyebrow.work}`}
            title={t.home.featuredTitle}
            description={t.home.featuredSub}
            action={{ href: "/projects", label: t.ui.viewAll }}
          />
        </Reveal>
        {featured.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((project, index) => (
              <Reveal key={project.id} delay={index * 80}>
                <ProjectCard project={project} t={t} lang={lang} />
              </Reveal>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted">{t.ui.empty}</p>
        )}
      </section>

      {/* About */}
      <section className="container-x py-16 sm:py-20">
        <Reveal>
          <div className="surface relative overflow-hidden p-8 sm:p-12">
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/[0.07] blur-3xl"
              aria-hidden="true"
            />
            <div className="relative grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
              <div>
                <p className="mono-label mb-3">{`02 — ${t.eyebrow.about}`}</p>
                <h2 className="text-2xl font-semibold sm:text-[30px]">{t.home.aboutTitle}</h2>
                <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted">{t.home.aboutSub}</p>
                <Link href="/about" className="link-underline mt-6 font-medium">
                  {t.home.aboutLink} <span aria-hidden="true">→</span>
                </Link>
              </div>
              <ul className="grid gap-px overflow-hidden rounded-xl border border-line bg-line">
                {t.about.principles.map((principle) => (
                  <li key={principle.t} className="bg-ink/70 px-5 py-4">
                    <p className="text-[13.5px] font-medium text-white">{principle.t}</p>
                    <p className="mt-1 text-[12.5px] leading-relaxed text-muted">{principle.d}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Tech stack */}
      <section className="container-x py-16 sm:py-20">
        <Reveal>
          <SectionHeading
            eyebrow={`03 — ${t.eyebrow.stack}`}
            title={t.home.stackTitle}
            description={t.home.stackSub}
            action={{ href: "/about#stack", label: t.ui.viewAll }}
          />
        </Reveal>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {technologies.map((tech, index) => (
            <Reveal key={tech.id} delay={index * 40}>
              <div className="card group h-full p-4">
                <div className="flex items-start justify-between">
                  <span className="font-mono text-[13px] font-medium tracking-tight text-white">
                    {tech.name}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-accent/50 transition group-hover:bg-accent" />
                </div>
                <p className="mt-2 text-[12px] leading-relaxed text-muted">{tech.note}</p>
                <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-2">
                  {tech.level}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Timeline preview */}
      <section className="container-x py-16 sm:py-20">
        <Reveal>
          <SectionHeading
            eyebrow={`04 — ${t.eyebrow.journey}`}
            title={t.home.timelineTitle}
            description={t.home.timelineSub}
            action={{ href: "/resume", label: t.nav.resume }}
          />
        </Reveal>
        <div className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          <div className="absolute left-0 right-0 top-[13px] hidden h-px bg-line lg:block" aria-hidden="true" />
          {milestones.map((milestone, index) => (
            <Reveal key={milestone.id} delay={index * 70}>
              <div className="relative">
                <span className="mb-5 hidden h-[7px] w-[7px] translate-y-[10px] rounded-full bg-accent lg:block" />
                <p className="font-mono text-[11px] tracking-[0.16em] text-accent">{milestone.period}</p>
                <p className="mt-2 text-[14px] font-medium text-white">{milestone.title}</p>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted">{milestone.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Journal */}
      {articles.length > 0 && (
        <section className="container-x py-16 sm:py-20">
          <Reveal>
            <SectionHeading
              eyebrow={`05 — ${t.eyebrow.journal}`}
              title={t.home.recentArticles}
              description={t.home.recentArticlesSub}
              action={{ href: "/journal", label: t.home.viewJournal }}
            />
          </Reveal>
          <div className="grid gap-4 md:grid-cols-3">
            {articles.map((article, index) => (
              <Reveal key={article.id} delay={index * 70}>
                <Link href={`/journal/${article.slug}`} className="card group flex h-full flex-col p-5">
                  <div className="flex items-center gap-3">
                    <span className="chip">{article.category}</span>
                    <span className="font-mono text-[10.5px] text-muted-2">
                      {article.read_minutes} {t.ui.readingTime}
                    </span>
                  </div>
                  <h3 className="mt-4 text-[16px] font-semibold leading-snug transition-colors group-hover:text-accent">
                    {article.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-muted">{article.excerpt}</p>
                  <div className="mt-auto flex items-center justify-between pt-5">
                    <time className="font-mono text-[10.5px] text-muted-2" dateTime={article.published_at}>
                      {article.published_at}
                    </time>
                    <span aria-hidden="true" className="text-muted transition group-hover:text-accent">
                      →
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* Contact CTA */}
      <section className="container-x pb-4 pt-10 sm:pt-16">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-line bg-gradient-to-b from-panel-2 to-ink px-6 py-14 text-center sm:px-12 sm:py-20">
            <div className="bg-grid opacity-60" aria-hidden="true" />
            <div className="relative">
              <p className="mono-label">{`06 — ${t.eyebrow.contact}`}</p>
              <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-semibold sm:text-[42px] sm:leading-[1.1]">
                {t.home.contactTitle}
              </h2>
              <p className="mx-auto mt-4 max-w-lg text-[15px] text-muted">{t.home.contactSub}</p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Link href="/contact" className="btn btn-primary h-11 px-6">
                  {t.home.contactCta}
                </Link>
                <Link href="/resume" className="btn h-11 px-6">
                  {t.nav.resume}
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
