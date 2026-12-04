import Link from "next/link";
import { getDictionary } from "@/lib/i18n";
import { listArticles } from "@/lib/data";
import { deleteArticle } from "../../actions";
import { ConfirmButton } from "@/components/admin/confirm-button";

export default async function AdminArticlesPage() {
  const { t } = await getDictionary();
  const articles = listArticles();

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold">{t.admin.articles}</h1>
          <p className="mt-1 font-mono text-[11px] text-muted-2">{articles.length} items</p>
        </div>
        <Link href="/admin/articles/new" className="btn btn-primary h-9 px-4 text-[12.5px]">
          ＋ {t.admin.newArticle}
        </Link>
      </div>

      {articles.length === 0 ? (
        <div className="surface px-6 py-14 text-center text-[13px] text-muted">{t.admin.empty}</div>
      ) : (
        <div className="surface divide-y divide-line-soft overflow-hidden">
          {articles.map((article) => (
            <div key={article.id} className="flex flex-wrap items-center gap-4 p-4">
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13.5px] font-medium text-white">{article.title}</p>
                <p className="font-mono text-[10.5px] text-muted-2">
                  {article.published_at} · {article.category} · {article.read_minutes} min
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Link href={`/journal/${article.slug}`} className="btn h-8 px-3 text-[11.5px]">
                  {t.admin.viewSite}
                </Link>
                <Link href={`/admin/articles/${article.id}`} className="btn h-8 px-3 text-[11.5px]">
                  {t.admin.edit}
                </Link>
                <form action={deleteArticle}>
                  <input type="hidden" name="id" value={article.id} />
                  <ConfirmButton label={t.admin.delete} message={t.admin.confirmDelete} />
                </form>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
