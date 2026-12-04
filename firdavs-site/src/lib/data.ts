import { getDb } from "./db";

export type Project = {
  id: number;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  problem: string;
  features: string[];
  tech: string[];
  category: string;
  status: string;
  demo_url: string;
  github_url: string;
  image_url: string;
  featured: number;
  sort_order: number;
  created_at: string;
};

export type Article = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  category: string;
  read_minutes: number;
  cover_url: string;
  published_at: string;
  created_at: string;
};

export type Experiment = {
  id: number;
  title: string;
  description: string;
  tags: string[];
  link: string;
  status: string;
  created_at: string;
};

export type Technology = {
  id: number;
  name: string;
  note: string;
  level: string;
  sort_order: number;
};

export type Milestone = {
  id: number;
  period: string;
  title: string;
  description: string;
  sort_order: number;
};

export type Message = {
  id: number;
  name: string;
  email: string;
  message: string;
  created_at: string;
};

function parseList(value: unknown): string[] {
  if (typeof value !== "string" || !value) return [];
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed.map(String) : [];
  } catch {
    return [];
  }
}

function mapProject(row: Record<string, unknown>): Project {
  return {
    ...(row as unknown as Project),
    features: parseList(row.features),
    tech: parseList(row.tech),
  };
}

function mapArticle(row: Record<string, unknown>): Article {
  return { ...(row as unknown as Article) };
}

function mapTechnology(row: Record<string, unknown>): Technology {
  return { ...(row as unknown as Technology) };
}

function mapMilestone(row: Record<string, unknown>): Milestone {
  return { ...(row as unknown as Milestone) };
}

export function listProjects(options?: { category?: string; search?: string }): Project[] {
  let sql = "SELECT * FROM projects";
  const clauses: string[] = [];
  const params: (string | number)[] = [];
  if (options?.category && options.category !== "all") {
    clauses.push("category = ?");
    params.push(options.category);
  }
  if (options?.search) {
    clauses.push("(LOWER(title) LIKE ? OR LOWER(tagline) LIKE ? OR LOWER(description) LIKE ? OR LOWER(tech) LIKE ?)");
    const q = `%${options.search.toLowerCase()}%`;
    params.push(q, q, q, q);
  }
  if (clauses.length) sql += ` WHERE ${clauses.join(" AND ")}`;
  sql += " ORDER BY featured DESC, sort_order ASC, id DESC";
  return (getDb().prepare(sql).all(...params) as Record<string, unknown>[]).map(mapProject);
}

export function listFeaturedProjects(limit = 3): Project[] {
  return (
    getDb()
      .prepare("SELECT * FROM projects WHERE featured = 1 ORDER BY sort_order ASC, id DESC LIMIT ?")
      .all(limit) as Record<string, unknown>[]
  ).map(mapProject);
}

export function getProjectBySlug(slug: string): Project | null {
  const row = getDb().prepare("SELECT * FROM projects WHERE slug = ?").get(slug) as
    | Record<string, unknown>
    | undefined;
  return row ? mapProject(row) : null;
}

export function getProjectById(id: number): Project | null {
  const row = getDb().prepare("SELECT * FROM projects WHERE id = ?").get(id) as
    | Record<string, unknown>
    | undefined;
  return row ? mapProject(row) : null;
}

export function listRelatedProjects(project: Project, limit = 3): Project[] {
  return (
    getDb()
      .prepare("SELECT * FROM projects WHERE id != ? ORDER BY (category = ?) DESC, id DESC LIMIT ?")
      .all(project.id, project.category, limit) as Record<string, unknown>[]
  ).map(mapProject);
}

export function listArticles(options?: { search?: string; limit?: number }): Article[] {
  let sql = "SELECT * FROM articles";
  const params: (string | number)[] = [];
  if (options?.search) {
    sql += " WHERE (LOWER(title) LIKE ? OR LOWER(excerpt) LIKE ? OR LOWER(body) LIKE ?)";
    const q = `%${options.search.toLowerCase()}%`;
    params.push(q, q, q);
  }
  sql += " ORDER BY published_at DESC, id DESC";
  if (options?.limit) {
    sql += " LIMIT ?";
    params.push(options.limit);
  }
  return (getDb().prepare(sql).all(...params) as Record<string, unknown>[]).map(mapArticle);
}

export function getArticleBySlug(slug: string): Article | null {
  const row = getDb().prepare("SELECT * FROM articles WHERE slug = ?").get(slug) as
    | Record<string, unknown>
    | undefined;
  return row ? mapArticle(row) : null;
}

export function getArticleById(id: number): Article | null {
  const row = getDb().prepare("SELECT * FROM articles WHERE id = ?").get(id) as
    | Record<string, unknown>
    | undefined;
  return row ? mapArticle(row) : null;
}

export function listExperiments(): Experiment[] {
  const rows = getDb()
    .prepare("SELECT * FROM experiments ORDER BY id DESC")
    .all() as Record<string, unknown>[];
  return rows.map((row) => ({ ...(row as unknown as Experiment), tags: parseList(row.tags) }));
}

export function listTechnologies(): Technology[] {
  return (
    getDb()
      .prepare("SELECT * FROM technologies ORDER BY sort_order ASC, id ASC")
      .all() as Record<string, unknown>[]
  ).map(mapTechnology);
}

export function listMilestones(): Milestone[] {
  return (
    getDb()
      .prepare("SELECT * FROM milestones ORDER BY sort_order ASC, id ASC")
      .all() as Record<string, unknown>[]
  ).map(mapMilestone);
}

export function listMessages(limit = 100): Message[] {
  return getDb()
    .prepare("SELECT * FROM messages ORDER BY id DESC LIMIT ?")
    .all(limit) as unknown as Message[];
}

export function getSettings(): Record<string, string> {
  const rows = getDb().prepare("SELECT key, value FROM settings").all() as {
    key: string;
    value: string;
  }[];
  return Object.fromEntries(rows.map((row) => [row.key, row.value]));
}

export function getSetting(key: string): string {
  const row = getDb().prepare("SELECT value FROM settings WHERE key = ?").get(key) as
    | { value: string }
    | undefined;
  return row?.value ?? "";
}

export function setSetting(key: string, value: string) {
  getDb()
    .prepare(
      "INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value",
    )
    .run(key, value);
}

export function dashboardCounts() {
  const db = getDb();
  const one = (sql: string) => (db.prepare(sql).get() as { c: number }).c;
  return {
    projects: one("SELECT COUNT(*) AS c FROM projects"),
    articles: one("SELECT COUNT(*) AS c FROM articles"),
    experiments: one("SELECT COUNT(*) AS c FROM experiments"),
    messages: one("SELECT COUNT(*) AS c FROM messages"),
    technologies: one("SELECT COUNT(*) AS c FROM technologies"),
    milestones: one("SELECT COUNT(*) AS c FROM milestones"),
  };
}
