import type { Metadata } from "next";
import Link from "next/link";
import { getDictionary } from "@/lib/i18n";
import { listArticles } from "@/lib/data";
import { Reveal } from "@/components/reveal";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDictionary();
  return { title: t.journal.title, description: t.journal.sub };
}

export default async function JournalPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { t } = await getDictionary();
  const { q } = await searchParams;
  const query = (q ?? "").trim();
  const articles = listArticles({ search: query || undefined });

  return (
    <div className="container-x pb-10 pt-14 sm:pt-20">
      <header className="mb-10 max-w-3xl">
        <p className="mono-label mb-4">{`04 — ${t.eyebrow.journal}`}</p>
        <h1 className="text-[clamp(2.2rem,5vw,3.4rem)] font-semibold leading-[1.05]">{t.journal.title}</h1>
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted">{t.journal.sub}</p>
      </header>

      <form method="GET" className="mb-10 flex max-w-md items-center gap-2" role="search">
        <div className="relative flex-1">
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
            name="q"
            defaultValue={query}
            placeholder={t.ui.searchArticles}
            aria-label={t.ui.search}
            className="input h-[40px] py-0 pl-9 text-[13px]"
          />
        </div>
        <button type="submit" className="btn h-[40px] px-4 text-[13px]">
          {t.ui.search}
        </button>
      </form>

      {query && (
        <p className="mono-label mb-6">
          {articles.length} — “{query}”
        </p>
      )}

      {articles.length === 0 ? (
        <div className="surface px-6 py-20 text-center">
          <p className="text-sm text-muted">{query ? t.ui.noResults : t.journal.empty}</p>
          {query && (
            <Link href="/journal" className="link-underline mt-4">
              {t.ui.clear}
            </Link>
          )}
        </div>
      ) : (
        <div className="divide-y divide-line-soft border-y border-line-soft">
          {articles.map((article, index) => (
            <Reveal key={article.id} delay={Math.min(index * 50, 200)}>
              <Link
                href={`/journal/${article.slug}`}
                className="group grid gap-4 py-7 transition-colors sm:grid-cols-[140px_1fr_auto] sm:items-start sm:gap-8"
              >
                <div className="flex items-center gap-3 sm:flex-col sm:items-start sm:gap-1.5">
                  <time className="font-mono text-[11px] tracking-wide text-muted-2" dateTime={article.published_at}>
                    {article.published_at}
                  </time>
                  <span className="chip">{article.category}</span>
                </div>
                <div>
                  <h2 className="text-[19px] font-semibold leading-snug transition-colors group-hover:text-accent sm:text-[21px]">
                    {article.title}
                  </h2>
                  <p className="mt-2 max-w-2xl text-[13.5px] leading-relaxed text-muted">{article.excerpt}</p>
                </div>
                <div className="flex items-center gap-4 sm:flex-col sm:items-end">
                  <span className="font-mono text-[10.5px] text-muted-2">
                    {article.read_minutes} {t.ui.readingTime}
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-muted transition group-hover:translate-x-1 group-hover:text-accent"
                  >
                    →
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
