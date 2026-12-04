"use client";

import { useActionState } from "react";
import Link from "next/link";
import type { Experiment, Milestone, Technology } from "@/lib/data";
import type { Dictionary } from "@/lib/i18n";
import {
  saveExperiment,
  saveMilestone,
  saveTechnology,
  saveSettings,
  type ActionState,
} from "@/app/admin/actions";
import { Field, Select, TextArea, ImageField } from "./fields";

function ErrorBox({ state }: { state: ActionState }) {
  if (!state?.error) return null;
  return (
    <p className="rounded-lg border border-red-400/25 bg-red-400/5 px-4 py-2.5 text-[12.5px] text-red-300" role="alert">
      {state.error}
    </p>
  );
}

function Actions({ t, href, pending }: { t: Dictionary; href: string; pending: boolean }) {
  return (
    <div className="flex items-center justify-end gap-3 border-t border-line-soft pt-5">
      <Link href={href} className="btn h-10 px-5 text-[13px]">
        {t.admin.cancel}
      </Link>
      <button type="submit" disabled={pending} className="btn btn-primary h-10 px-6 text-[13px]">
        {pending ? t.admin.saving : t.admin.save}
      </button>
    </div>
  );
}

export function ExperimentForm({ item, t }: { item?: Experiment | null; t: Dictionary }) {
  const [state, formAction, pending] = useActionState<ActionState, FormData>(saveExperiment, null);
  return (
    <form action={formAction} className="space-y-6">
      {item && <input type="hidden" name="id" value={item.id} />}
      <div className="surface space-y-5 p-5 sm:p-6">
        <Field label={t.admin.title} name="title" defaultValue={item?.title} required />
        <TextArea label={t.admin.description} name="description" defaultValue={item?.description} rows={3} />
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label={t.admin.tags} name="tags" defaultValue={item?.tags.join(", ")} />
          <Select
            label={t.admin.status}
            name="status"
            defaultValue={item?.status ?? "in-progress"}
            options={[
              { value: "in-progress", label: t.status["in-progress"] },
              { value: "completed", label: t.status.completed },
              { value: "planned", label: t.status.planned },
            ]}
          />
        </div>
        <Field label={t.admin.link} name="link" defaultValue={item?.link} placeholder="https://…" />
        <ErrorBox state={state} />
      </div>
      <Actions t={t} href="/admin/experiments" pending={pending} />
    </form>
  );
}

export function TechnologyForm({ item, t }: { item?: Technology | null; t: Dictionary }) {
  const [state, formAction, pending] = useActionState<ActionState, FormData>(saveTechnology, null);
  return (
    <form action={formAction} className="space-y-6">
      {item && <input type="hidden" name="id" value={item.id} />}
      <div className="surface space-y-5 p-5 sm:p-6">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label={t.admin.name} name="name" defaultValue={item?.name} required />
          <Field label={t.admin.order} name="sort_order" type="number" defaultValue={item?.sort_order ?? 0} />
        </div>
        <Field label={t.admin.note} name="note" defaultValue={item?.note} />
        <Select
          label={t.admin.level}
          name="level"
          defaultValue={item?.level ?? "Learning"}
          options={[
            { value: "Learning", label: "Learning" },
            { value: "Comfortable", label: "Comfortable" },
            { value: "Exploring", label: "Exploring" },
          ]}
        />
        <ErrorBox state={state} />
      </div>
      <Actions t={t} href="/admin/technologies" pending={pending} />
    </form>
  );
}

export function MilestoneForm({ item, t }: { item?: Milestone | null; t: Dictionary }) {
  const [state, formAction, pending] = useActionState<ActionState, FormData>(saveMilestone, null);
  return (
    <form action={formAction} className="space-y-6">
      {item && <input type="hidden" name="id" value={item.id} />}
      <div className="surface space-y-5 p-5 sm:p-6">
        <div className="grid gap-5 sm:grid-cols-3">
          <Field label={t.admin.period} name="period" defaultValue={item?.period} placeholder="2026" />
          <Field label={t.admin.title} name="title" defaultValue={item?.title} required className="sm:col-span-2" />
        </div>
        <TextArea label={t.admin.note} name="description" defaultValue={item?.description} rows={3} />
        <Field label={t.admin.order} name="sort_order" type="number" defaultValue={item?.sort_order ?? 0} />
        <ErrorBox state={state} />
      </div>
      <Actions t={t} href="/admin/milestones" pending={pending} />
    </form>
  );
}

export function SettingsForm({
  settings,
  t,
}: {
  settings: Record<string, string>;
  t: Dictionary;
}) {
  const [state, formAction, pending] = useActionState<ActionState, FormData>(saveSettings, null);
  return (
    <form action={formAction} className="space-y-6">
      <div className="surface p-5 sm:p-6">
        <p className="mono-label mb-5">{t.admin.profile}</p>
        <p className="-mt-2 mb-5 text-[12px] text-muted">{t.admin.profileHint}</p>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label={t.admin.name} name="name" defaultValue={settings.name} />
          <Field label={t.admin.headline} name="headline" defaultValue={settings.headline} />
          <Field label={t.admin.email} name="email" defaultValue={settings.email} type="email" />
          <Field label={t.admin.phone} name="phone" defaultValue={settings.phone} placeholder="+998 90 000 00 00" />
          <Field label={t.admin.location} name="location" defaultValue={settings.location} />
          <Field label={t.admin.telegram} name="telegram" defaultValue={settings.telegram} placeholder="https://t.me/…" />
          <Field label={t.admin.github} name="github" defaultValue={settings.github} placeholder="https://github.com/…" />
          <Field label={t.admin.linkedin} name="linkedin" defaultValue={settings.linkedin} placeholder="https://linkedin.com/in/…" />
        </div>
      </div>

      <div className="surface p-5 sm:p-6">
        <p className="mono-label mb-4">{t.admin.cv}</p>
        <p className="mb-4 text-[12px] text-muted">{t.admin.cvHint}</p>
        {settings.cv_url && (
          <div className="mb-4 flex items-center gap-4 rounded-xl border border-line bg-ink-2 px-4 py-3">
            <a href={settings.cv_url} target="_blank" rel="noopener noreferrer" className="text-[12.5px] text-accent hover:underline">
              {t.admin.cvCurrent} ↗
            </a>
            <label className="ml-auto flex items-center gap-2 text-[12px] text-muted">
              <input type="checkbox" name="cv_remove" className="accent-[#7cf0c0]" />
              {t.admin.removeImage}
            </label>
          </div>
        )}
        <input
          type="file"
          name="cv"
          accept="application/pdf"
          className="block w-full cursor-pointer rounded-xl border border-line bg-ink-2 px-3 py-2.5 text-[12.5px] text-muted file:mr-3 file:rounded-full file:border-0 file:bg-white/10 file:px-3 file:py-1.5 file:text-[11.5px] file:text-white"
        />
        <ErrorBox state={state} />
        {state?.success && (
          <p className="mt-3 text-[12.5px] text-accent" role="status">
            {t.admin.saved}
          </p>
        )}
      </div>

      <Actions t={t} href="/admin" pending={pending} />
    </form>
  );
}
