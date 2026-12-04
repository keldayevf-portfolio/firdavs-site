import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary } from "@/lib/i18n";
import { getArticleById } from "@/lib/data";
import { ArticleForm } from "@/components/admin/article-form";

export default async function AdminArticleFormPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { t } = await getDictionary();
  const isNew = id === "new";
  const article = isNew ? null : getArticleById(Number(id));
  if (!isNew && !article) notFound();

  return (
    <div>
      <Link href="/admin/articles" className="link-underline mb-5 text-[12px]">
        ← {t.admin.articles}
      </Link>
      <h1 className="mb-6 text-xl font-semibold">
        {isNew ? t.admin.newArticle : t.admin.editArticle}
      </h1>
      <ArticleForm article={article} t={t} />
    </div>
  );
}
