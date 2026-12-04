"use client";

import { useActionState } from "react";
import Link from "next/link";
import type { Article } from "@/lib/data";
import type { Dictionary } from "@/lib/i18n";
import { saveArticle, type ActionState } from "@/app/admin/actions";
import { Field, TextArea, ImageField } from "./fields";

const errorText: Record<string, string> = {
  title_required: "Title is required.",
  body_required: "The article body needs at least 20 characters.",
  upload_failed: "Cover upload failed — use an image under 8 MB.",
  save_failed: "Could not save. Please try again.",
};

export function ArticleForm({ article, t }: { article?: Article | null; t: Dictionary }) {
  const [state, formAction, pending] = useActionState<ActionState, FormData>(saveArticle, null);

  return (
    <form action={formAction} className="space-y-6">
      {article && <input type="hidden" name="id" value={article.id} />}

      <div className="surface grid gap-5 p-5 sm:grid-cols-2 sm:p-6">
        <Field label={t.admin.title} name="title" defaultValue={article?.title} required className="sm:col-span-2" />
        <Field label={t.admin.slug} name="slug" defaultValue={article?.slug} hint="/journal/…" />
        <Field label={t.admin.category} name="category" defaultValue={article?.category ?? "Notes"} />
        <Field
          label={t.admin.readMinutes}
          name="read_minutes"
          type="number"
          defaultValue={article?.read_minutes ?? 5}
        />
        <Field
          label={t.admin.publishedAt}
          name="published_at"
          type="date"
          defaultValue={article?.published_at ?? new Date().toISOString().slice(0, 10)}
        />
        <TextArea
          label={t.admin.excerpt}
          name="excerpt"
          defaultValue={article?.excerpt}
          rows={2}
          className="sm:col-span-2"
        />
        <div className="sm:col-span-2">
          <ImageField label={t.admin.cover} name="cover" current={article?.cover_url || undefined} hint={t.admin.imageHint} />
        </div>
      </div>

      <div className="surface p-5 sm:p-6">
        <TextArea
          label={t.admin.body}
          name="body"
          defaultValue={article?.body}
          rows={18}
          mono
          required
          hint="Markdown: ## headings, - lists, 1. numbers, > quotes, `code`, **bold**, [links](https://…)."
        />
      </div>

      {state?.error && (
        <p className="rounded-lg border border-red-400/25 bg-red-400/5 px-4 py-2.5 text-[12.5px] text-red-300" role="alert">
          {errorText[state.error] ?? state.error}
        </p>
      )}

      <div className="flex items-center justify-end gap-3 border-t border-line-soft pt-5">
        <Link href="/admin/articles" className="btn h-10 px-5 text-[13px]">
          {t.admin.cancel}
        </Link>
        <button type="submit" disabled={pending} className="btn btn-primary h-10 px-6 text-[13px]">
          {pending ? t.admin.saving : t.admin.save}
        </button>
      </div>
    </form>
  );
}
