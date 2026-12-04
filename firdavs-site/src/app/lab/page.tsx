import type { Metadata } from "next";
import { getDictionary } from "@/lib/i18n";
import { listExperiments } from "@/lib/data";
import { Reveal } from "@/components/reveal";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDictionary();
  return { title: t.lab.title, description: t.lab.sub };
}

export default async function LabPage() {
  const { t } = await getDictionary();
  const experiments = listExperiments();

  return (
    <div className="container-x pb-10 pt-14 sm:pt-20">
      <header className="mb-12 max-w-3xl">
        <div className="mb-4 flex items-center gap-3">
          <p className="mono-label">{`02 — ${t.eyebrow.lab}`}</p>
          <span className="h-px flex-1 max-w-[80px] bg-line" />
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-2">
            experiments / prototypes
          </span>
        </div>
        <h1 className="text-[clamp(2.2rem,5vw,3.4rem)] font-semibold leading-[1.05]">{t.lab.title}</h1>
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted">{t.lab.sub}</p>
      </header>

      {experiments.length === 0 ? (
        <div className="surface px-6 py-20 text-center text-sm text-muted">{t.lab.empty}</div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {experiments.map((experiment, index) => (
            <Reveal key={experiment.id} delay={index * 60}>
              <article className="card group flex h-full flex-col p-6">
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-muted-2">
                    LAB_{String(experiment.id).padStart(3, "0")}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] ${
                      experiment.status === "completed" ? "text-accent" : "text-amber-300"
                    }`}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-current" />
                    {(t.status as Record<string, string>)[experiment.status] ?? experiment.status}
                  </span>
                </div>
                <h2 className="mt-5 text-[17px] font-semibold leading-snug">{experiment.title}</h2>
                <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{experiment.description}</p>

                <div className="mt-auto pt-5">
                  <p className="mono-label mb-2">{t.lab.tags}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {experiment.tags.map((tag) => (
                      <span key={tag} className="chip">
                        {tag}
                      </span>
                    ))}
                  </div>
                  {experiment.link && (
                    <a
                      href={experiment.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-underline mt-4 font-medium"
                    >
                      {t.lab.open} <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
