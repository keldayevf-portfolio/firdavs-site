"use client";

import { useActionState } from "react";
import Link from "next/link";
import type { Project } from "@/lib/data";
import type { Dictionary } from "@/lib/i18n";
import { saveProject, type ActionState } from "@/app/admin/actions";
import { Field, TextArea, Select, ImageField, Toggle } from "./fields";

const errorText: Record<string, string> = {
  title_required: "Title is required.",
  upload_failed: "Image upload failed — use a JPG/PNG/WebP under 8 MB.",
  save_failed: "Could not save. Please try again.",
};

export function ProjectForm({ project, t }: { project?: Project | null; t: Dictionary }) {
  const [state, formAction, pending] = useActionState<ActionState, FormData>(saveProject, null);

  return (
    <form action={formAction} className="space-y-6">
      {project && <input type="hidden" name="id" value={project.id} />}

      <div className="surface p-5 sm:p-6">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label={t.admin.title} name="title" defaultValue={project?.title} required className="sm:col-span-2" />
          <Field
            label={t.admin.slug}
            name="slug"
            defaultValue={project?.slug}
            placeholder="my-project"
            hint="/projects/my-project"
          />
          <Field label={t.admin.order} name="sort_order" type="number" defaultValue={project?.sort_order ?? 0} />
          <TextArea
            label={t.admin.tagline}
            name="tagline"
            defaultValue={project?.tagline}
            rows={2}
            className="sm:col-span-2"
          />
          <Select
            label={t.admin.category}
            name="category"
            defaultValue={project?.category ?? "web"}
            options={Object.entries(t.category).map(([value, label]) => ({ value, label }))}
          />
          <Select
            label={t.admin.status}
            name="status"
            defaultValue={project?.status ?? "in-progress"}
            options={Object.entries(t.status).map(([value, label]) => ({ value, label }))}
          />
        </div>
      </div>

      <div className="surface space-y-5 p-5 sm:p-6">
        <TextArea
          label={t.admin.description}
          name="description"
          defaultValue={project?.description}
          rows={6}
          hint="Markdown supported: ## headings, - lists, **bold**, `code`, links."
        />
        <TextArea label={t.admin.problem} name="problem" defaultValue={project?.problem} rows={3} />
        <TextArea
          label={t.admin.features}
          name="features"
          defaultValue={project?.features.join("\n")}
          rows={5}
        />
        <Field label={t.admin.tech} name="tech" defaultValue={project?.tech.join(", ")} />
      </div>

      <div className="surface grid gap-5 p-5 sm:grid-cols-2 sm:p-6">
        <Field label={t.admin.demoUrl} name="demo_url" defaultValue={project?.demo_url} placeholder="https://…" />
        <Field label={t.admin.githubUrl} name="github_url" defaultValue={project?.github_url} placeholder="https://github.com/…" />
        <div className="sm:col-span-2">
          <ImageField label={t.admin.image} name="image" current={project?.image_url || undefined} hint={t.admin.imageHint} />
        </div>
        <div className="sm:col-span-2">
          <Toggle label={t.admin.featured} name="featured" defaultChecked={project?.featured === 1} />
        </div>
      </div>

      {state?.error && (
        <p className="rounded-lg border border-red-400/25 bg-red-400/5 px-4 py-2.5 text-[12.5px] text-red-300" role="alert">
          {errorText[state.error] ?? state.error}
        </p>
      )}

      <div className="flex items-center justify-end gap-3 border-t border-line-soft pt-5">
        <Link href="/admin/projects" className="btn h-10 px-5 text-[13px]">
          {t.admin.cancel}
        </Link>
        <button type="submit" disabled={pending} className="btn btn-primary h-10 px-6 text-[13px]">
          {pending ? t.admin.saving : t.admin.save}
        </button>
      </div>
    </form>
  );
}
