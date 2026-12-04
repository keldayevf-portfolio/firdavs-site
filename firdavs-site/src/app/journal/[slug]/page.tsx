import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary } from "@/lib/i18n";
import { getArticleBySlug, listArticles } from "@/lib/data";
import { renderMarkdown } from "@/lib/markdown";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Not found" };
  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt,
      publishedTime: article.published_at,
    },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const { t } = await getDictionary();
  const others = listArticles({ limit: 4 }).filter((item) => item.id !== article.id).slice(0, 3);

  return (
    <article className="container-x pb-10 pt-10 sm:pt-16">
      <Link href="/journal" className="link-underline mb-8">
        <span aria-hidden="true">←</span> {t.journal.title}
      </Link>

      <header className="max-w-3xl">
        <div className="flex flex-wrap items-center gap-3">
          <span className="chip">{article.category}</span>
          <time className="font-mono text-[11px] tracking-wide text-muted-2" dateTime={article.published_at}>
            {article.published_at}
          </time>
          <span className="font-mono text-[11px] text-muted-2">
            · {article.read_minutes} {t.ui.readingTime}
          </span>
        </div>
        <h1 className="mt-5 text-[clamp(2rem,4.6vw,3rem)] font-semibold leading-[1.1]">{article.title}</h1>
        <p className="mt-4 text-[16px] leading-relaxed text-muted">{article.excerpt}</p>
      </header>

      {article.cover_url && (
        <div className="mt-10 overflow-hidden rounded-2xl border border-line">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={article.cover_url} alt={article.title} className="w-full object-cover" />
        </div>
      )}

      <div className="divider my-10" />

      <div className="grid gap-12 lg:grid-cols-[1fr_220px]">
        <div
          className="prose-custom max-w-2xl text-[15.5px]"
          dangerouslySetInnerHTML={{ __html: renderMarkdown(article.body) }}
        />

        <aside className="hidden lg:block">
          <div className="sticky top-24 space-y-4">
            <p className="mono-label">{t.journal.all}</p>
            <ul className="space-y-3">
              {others.map((item) => (
                <li key={item.id}>
                  <Link
                    href={`/journal/${item.slug}`}
                    className="block text-[13px] leading-snug text-muted transition-colors hover:text-white"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="divider" />
            <Link href="/journal" className="link-underline">
              {t.journal.title} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </aside>
      </div>

      {others.length > 0 && (
        <section className="mt-16 lg:hidden">
          <div className="divider mb-8" />
          <p className="mono-label mb-4">{t.journal.more}</p>
          <div className="space-y-4">
            {others.map((item) => (
              <Link
                key={item.id}
                href={`/journal/${item.slug}`}
                className="block rounded-xl border border-line bg-panel/50 p-4"
              >
                <p className="text-[14px] font-medium text-white">{item.title}</p>
                <p className="mt-1 text-[12px] text-muted">{item.excerpt}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
