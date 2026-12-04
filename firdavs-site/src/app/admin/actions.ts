"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { checkPassword, isAuthenticated } from "@/lib/auth";
import { SESSION_COOKIE, createSessionToken, sessionCookieOptions } from "@/lib/session";
import { getDb } from "@/lib/db";
import { setSetting } from "@/lib/data";
import { removeUpload, saveUpload } from "@/lib/uploads";

export type ActionState = { error?: string; success?: string } | null;

const attempts = new Map<string, { count: number; reset: number }>();

async function requireAuth() {
  if (!(await isAuthenticated())) redirect("/admin/login");
}

function field(formData: FormData, key: string, max = 8000): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function lines(value: string): string[] {
  return value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

function commaList(value: string): string[] {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function slugify(value: string, fallback: string): string {
  const slug = value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
  return slug || `${fallback}-${Date.now().toString(36)}`;
}

function uniqueSlug(table: "projects" | "articles", slug: string, id?: number): string {
  const db = getDb();
  let candidate = slug;
  let counter = 2;
  for (;;) {
    const existing = db
      .prepare(`SELECT id FROM ${table} WHERE slug = ?`)
      .get(candidate) as { id: number } | undefined;
    if (!existing || existing.id === id) return candidate;
    candidate = `${slug}-${counter}`;
    counter += 1;
  }
}

function refreshSite() {
  revalidatePath("/", "layout");
}

export async function loginAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const head = await headers();
  const ip =
    head.get("cf-connecting-ip") ||
    head.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "local";
  const now = Date.now();
  const record = attempts.get(ip);
  if (record && record.reset > now && record.count >= 6) {
    return { error: "too_many" };
  }
  if (!record || record.reset <= now) {
    attempts.set(ip, { count: 0, reset: now + 60_000 });
  }

  const password = field(formData, "password", 256);
  if (!password || !checkPassword(password)) {
    const current = attempts.get(ip) ?? { count: 0, reset: now + 60_000 };
    attempts.set(ip, { count: current.count + 1, reset: current.reset });
    return { error: "invalid" };
  }

  attempts.delete(ip);
  const token = await createSessionToken();
  const store = await cookies();
  store.set(SESSION_COOKIE, token, sessionCookieOptions);

  const next = field(formData, "next", 300);
  redirect(next.startsWith("/admin") ? next : "/admin");
}

export async function logoutAction() {
  const store = await cookies();
  store.set(SESSION_COOKIE, "", { ...sessionCookieOptions, maxAge: 0 });
  redirect("/admin/login");
}

async function handleUpload(
  formData: FormData,
  key: string,
  kind: "image" | "pdf",
  current: string,
): Promise<{ url: string; error?: string }> {
  const file = formData.get(key);
  const remove = formData.get(`${key}_remove`) === "on";
  if (remove && current) {
    await removeUpload(current);
    return { url: "" };
  }
  if (!(file instanceof File) || file.size === 0) return { url: current };
  const result = await saveUpload(file, kind);
  if ("error" in result) return { url: current, error: kind === "pdf" ? "pdf_failed" : "upload_failed" };
  if (current) await removeUpload(current);
  return { url: result.url };
}

export async function saveProject(_prev: ActionState, formData: FormData): Promise<ActionState> {
  await requireAuth();
  const id = Number(field(formData, "id")) || undefined;
  const title = field(formData, "title", 140);
  if (title.length < 2) return { error: "title_required" };

  const existing = id
    ? (getDb().prepare("SELECT image_url FROM projects WHERE id = ?").get(id) as
        | { image_url: string }
        | undefined)
    : undefined;

  const upload = await handleUpload(formData, "image", "image", existing?.image_url ?? "");
  if (upload.error) return { error: upload.error };

  const slug = uniqueSlug("projects", slugify(field(formData, "slug", 100) || title, "project"), id);
  const values = [
    slug,
    title,
    field(formData, "tagline", 300),
    field(formData, "description", 20000),
    field(formData, "problem", 5000),
    JSON.stringify(lines(field(formData, "features", 5000))),
    JSON.stringify(commaList(field(formData, "tech", 500))),
    field(formData, "category", 30) || "other",
    field(formData, "status", 30) || "planned",
    field(formData, "demo_url", 500),
    field(formData, "github_url", 500),
    upload.url,
    formData.get("featured") === "on" ? 1 : 0,
    Number(field(formData, "sort_order", 10)) || 0,
  ];

  try {
    if (id) {
      getDb()
        .prepare(
          `UPDATE projects SET slug=?, title=?, tagline=?, description=?, problem=?, features=?, tech=?, category=?, status=?, demo_url=?, github_url=?, image_url=?, featured=?, sort_order=? WHERE id=?`,
        )
        .run(...values, id);
    } else {
      getDb()
        .prepare(
          `INSERT INTO projects (slug, title, tagline, description, problem, features, tech, category, status, demo_url, github_url, image_url, featured, sort_order) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
        )
        .run(...values);
    }
  } catch {
    return { error: "save_failed" };
  }

  refreshSite();
  redirect("/admin/projects");
}

export async function deleteProject(formData: FormData) {
  await requireAuth();
  const id = Number(field(formData, "id"));
  if (id) {
    const row = getDb().prepare("SELECT image_url FROM projects WHERE id = ?").get(id) as
      | { image_url: string }
      | undefined;
    if (row?.image_url) await removeUpload(row.image_url);
    getDb().prepare("DELETE FROM projects WHERE id = ?").run(id);
  }
  refreshSite();
  redirect("/admin/projects");
}

export async function saveArticle(_prev: ActionState, formData: FormData): Promise<ActionState> {
  await requireAuth();
  const id = Number(field(formData, "id")) || undefined;
  const title = field(formData, "title", 180);
  const body = field(formData, "body", 60000);
  if (title.length < 2) return { error: "title_required" };
  if (body.length < 20) return { error: "body_required" };

  const existing = id
    ? (getDb().prepare("SELECT cover_url FROM articles WHERE id = ?").get(id) as
        | { cover_url: string }
        | undefined)
    : undefined;
  const upload = await handleUpload(formData, "cover", "image", existing?.cover_url ?? "");
  if (upload.error) return { error: upload.error };

  const slug = uniqueSlug("articles", slugify(field(formData, "slug", 100) || title, "article"), id);
  const values = [
    slug,
    title,
    field(formData, "excerpt", 400),
    body,
    field(formData, "category", 60) || "Notes",
    Math.max(1, Math.min(120, Number(field(formData, "read_minutes", 5)) || 5)),
    upload.url,
    field(formData, "published_at", 20) || new Date().toISOString().slice(0, 10),
  ];

  try {
    if (id) {
      getDb()
        .prepare(
          `UPDATE articles SET slug=?, title=?, excerpt=?, body=?, category=?, read_minutes=?, cover_url=?, published_at=? WHERE id=?`,
        )
        .run(...values, id);
    } else {
      getDb()
        .prepare(
          `INSERT INTO articles (slug, title, excerpt, body, category, read_minutes, cover_url, published_at) VALUES (?,?,?,?,?,?,?,?)`,
        )
        .run(...values);
    }
  } catch {
    return { error: "save_failed" };
  }

  refreshSite();
  redirect("/admin/articles");
}

export async function deleteArticle(formData: FormData) {
  await requireAuth();
  const id = Number(field(formData, "id"));
  if (id) {
    const row = getDb().prepare("SELECT cover_url FROM articles WHERE id = ?").get(id) as
      | { cover_url: string }
      | undefined;
    if (row?.cover_url) await removeUpload(row.cover_url);
    getDb().prepare("DELETE FROM articles WHERE id = ?").run(id);
  }
  refreshSite();
  redirect("/admin/articles");
}

export async function saveExperiment(_prev: ActionState, formData: FormData): Promise<ActionState> {
  await requireAuth();
  const id = Number(field(formData, "id")) || undefined;
  const title = field(formData, "title", 140);
  if (title.length < 2) return { error: "title_required" };
  const values = [
    title,
    field(formData, "description", 3000),
    JSON.stringify(commaList(field(formData, "tags", 400))),
    field(formData, "link", 500),
    field(formData, "status", 30) || "in-progress",
  ];
  try {
    if (id) {
      getDb()
        .prepare("UPDATE experiments SET title=?, description=?, tags=?, link=?, status=? WHERE id=?")
        .run(...values, id);
    } else {
      getDb()
        .prepare("INSERT INTO experiments (title, description, tags, link, status) VALUES (?,?,?,?,?)")
        .run(...values);
    }
  } catch {
    return { error: "save_failed" };
  }
  refreshSite();
  redirect("/admin/experiments");
}

export async function deleteExperiment(formData: FormData) {
  await requireAuth();
  const id = Number(field(formData, "id"));
  if (id) getDb().prepare("DELETE FROM experiments WHERE id = ?").run(id);
  refreshSite();
  redirect("/admin/experiments");
}

export async function saveTechnology(_prev: ActionState, formData: FormData): Promise<ActionState> {
  await requireAuth();
  const id = Number(field(formData, "id")) || undefined;
  const name = field(formData, "name", 60);
  if (name.length < 1) return { error: "name_required" };
  const values = [
    name,
    field(formData, "note", 300),
    field(formData, "level", 40) || "Learning",
    Number(field(formData, "sort_order", 10)) || 0,
  ];
  try {
    if (id) {
      getDb()
        .prepare("UPDATE technologies SET name=?, note=?, level=?, sort_order=? WHERE id=?")
        .run(...values, id);
    } else {
      getDb()
        .prepare("INSERT INTO technologies (name, note, level, sort_order) VALUES (?,?,?,?)")
        .run(...values);
    }
  } catch {
    return { error: "save_failed" };
  }
  refreshSite();
  redirect("/admin/technologies");
}

export async function deleteTechnology(formData: FormData) {
  await requireAuth();
  const id = Number(field(formData, "id"));
  if (id) getDb().prepare("DELETE FROM technologies WHERE id = ?").run(id);
  refreshSite();
  redirect("/admin/technologies");
}

export async function saveMilestone(_prev: ActionState, formData: FormData): Promise<ActionState> {
  await requireAuth();
  const id = Number(field(formData, "id")) || undefined;
  const title = field(formData, "title", 140);
  if (title.length < 2) return { error: "title_required" };
  const values = [
    field(formData, "period", 30),
    title,
    field(formData, "description", 2000),
    Number(field(formData, "sort_order", 10)) || 0,
  ];
  try {
    if (id) {
      getDb()
        .prepare("UPDATE milestones SET period=?, title=?, description=?, sort_order=? WHERE id=?")
        .run(...values, id);
    } else {
      getDb()
        .prepare("INSERT INTO milestones (period, title, description, sort_order) VALUES (?,?,?,?)")
        .run(...values);
    }
  } catch {
    return { error: "save_failed" };
  }
  refreshSite();
  redirect("/admin/milestones");
}

export async function deleteMilestone(formData: FormData) {
  await requireAuth();
  const id = Number(field(formData, "id"));
  if (id) getDb().prepare("DELETE FROM milestones WHERE id = ?").run(id);
  refreshSite();
  redirect("/admin/milestones");
}

export async function saveSettings(_prev: ActionState, formData: FormData): Promise<ActionState> {
  await requireAuth();
  const keys = ["name", "headline", "email", "phone", "telegram", "github", "linkedin", "location"];
  for (const key of keys) {
    setSetting(key, field(formData, key, 300));
  }

  const cv = formData.get("cv");
  if (cv instanceof File && cv.size > 0) {
    const result = await saveUpload(cv, "pdf");
    if ("error" in result) return { error: "pdf_failed" };
    setSetting("cv_url", result.url);
  }
  if (formData.get("cv_remove") === "on") setSetting("cv_url", "");

  refreshSite();
  return { success: "saved" };
}

export async function deleteMessage(formData: FormData) {
  await requireAuth();
  const id = Number(field(formData, "id"));
  if (id) getDb().prepare("DELETE FROM messages WHERE id = ?").run(id);
  redirect("/admin/messages");
}
