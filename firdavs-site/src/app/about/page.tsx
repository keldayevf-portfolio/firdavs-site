import type { Metadata } from "next";
import Link from "next/link";
import { getDictionary } from "@/lib/i18n";
import { listMilestones, listTechnologies } from "@/lib/data";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/ui";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDictionary();
  return { title: t.about.title, description: t.about.sub };
}

export default async function AboutPage() {
  const { t } = await getDictionary();
  const technologies = listTechnologies();
  const milestones = listMilestones();

  return (
    <div className="pb-10">
      <header className="relative overflow-hidden border-b border-line-soft">
        <div className="bg-aura" aria-hidden="true" />
        <div className="container-x relative py-16 sm:py-24">
          <p className="mono-label mb-4">{`03 — ${t.eyebrow.about}`}</p>
          <h1 className="max-w-3xl text-[clamp(2.3rem,5.5vw,3.8rem)] font-semibold leading-[1.04]">
            {t.about.title}
            <span className="text-accent">.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-[16px] leading-relaxed text-muted">{t.about.sub}</p>
        </div>
      </header>

      <div className="container-x grid gap-14 py-16 lg:grid-cols-[1fr_300px] lg:gap-20">
        <div className="space-y-14">
          <Reveal>
            <p className="text-[19px] leading-relaxed text-white/90">{t.about.opening}</p>
          </Reveal>

          <Reveal>
            <section>
              <h2 className="text-2xl font-semibold">{t.about.backgroundTitle}</h2>
              <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-muted">
                {t.about.background.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                ))}
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section className="grid gap-6 sm:grid-cols-2">
              <div className="surface p-6">
                <p className="mono-label mb-4">{t.about.interestsTitle}</p>
                <ul className="space-y-2.5 text-[13.5px] text-muted">
                  {t.about.interests.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span className="text-accent" aria-hidden="true">
                        —
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="surface p-6">
                <p className="mono-label mb-4">{t.about.goalsTitle}</p>
                <ul className="space-y-2.5 text-[13.5px] text-muted">
                  {t.about.goals.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span className="text-accent" aria-hidden="true">
                        —
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section className="grid gap-8 sm:grid-cols-2">
              <div>
                <h2 className="text-xl font-semibold">{t.about.journeyTitle}</h2>
                <p className="mt-3 text-[14.5px] leading-relaxed text-muted">{t.about.journey}</p>
              </div>
              <div>
                <h2 className="text-xl font-semibold">{t.about.visionTitle}</h2>
                <p className="mt-3 text-[14.5px] leading-relaxed text-muted">{t.about.vision}</p>
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section id="stack" className="scroll-mt-24">
              <h2 className="text-2xl font-semibold">{t.home.stackTitle}</h2>
              <p className="mt-2 text-[14px] text-muted">{t.home.stackSub}</p>
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {technologies.map((tech) => (
                  <div key={tech.id} className="card p-4">
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-mono text-[13px] font-medium text-white">{tech.name}</span>
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent/50" />
                    </div>
                    <p className="mt-2 text-[12px] leading-relaxed text-muted">{tech.note}</p>
                    <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-2">
                      {tech.level}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section>
              <h2 className="text-2xl font-semibold">{t.timeline.title}</h2>
              <p className="mt-2 text-[14px] text-muted">{t.timeline.sub}</p>
              <ol className="mt-8 space-y-0">
                {milestones.map((milestone, index) => (
                  <li key={milestone.id} className="relative flex gap-5 pb-8 last:pb-0">
                    <div className="relative flex flex-col items-center">
                      <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-accent ring-4 ring-accent/10" />
                      {index < milestones.length - 1 && <span className="mt-1 w-px flex-1 bg-line" />}
                    </div>
                    <div className="pb-1">
                      <p className="font-mono text-[11px] tracking-[0.16em] text-accent">{milestone.period}</p>
                      <p className="mt-1.5 text-[15px] font-medium text-white">{milestone.title}</p>
                      <p className="mt-1.5 max-w-xl text-[13.5px] leading-relaxed text-muted">
                        {milestone.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          </Reveal>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <div className="surface p-5">
            <p className="mono-label mb-3">How I work</p>
            <ul className="space-y-4">
              {t.about.principles.map((principle) => (
                <li key={principle.t}>
                  <p className="text-[13px] font-medium text-white">{principle.t}</p>
                  <p className="mt-0.5 text-[12px] leading-relaxed text-muted">{principle.d}</p>
                </li>
              ))}
            </ul>
          </div>
          <Link href="/resume" className="btn w-full justify-between">
            {t.nav.resume}
            <span aria-hidden="true">→</span>
          </Link>
          <Link href="/contact" className="btn w-full justify-between">
            {t.nav.contact}
            <span aria-hidden="true">→</span>
          </Link>
        </aside>
      </div>
    </div>
  );
}
