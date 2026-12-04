import { getSettings } from "@/lib/data";
import type { Dictionary } from "@/lib/i18n";

type Repo = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  fork: boolean;
  updated_at: string;
};

function usernameFrom(url: string): string | null {
  const match = url.match(/github\.com\/([A-Za-z0-9-]+)/i);
  if (!match) return null;
  const name = match[1];
  if (["orgs", "features", "topics", "about"].includes(name.toLowerCase())) return null;
  return name;
}

async function fetchRepos(username: string): Promise<Repo[]> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "firdavs-dev-portfolio",
  };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  try {
    const response = await fetch(
      `https://api.github.com/users/${username}/repos?sort=updated&per_page=6&type=owner`,
      { headers, next: { revalidate: 3600 } },
    );
    if (!response.ok) return [];
    const data = (await response.json()) as Repo[];
    return Array.isArray(data) ? data.filter((repo) => !repo.fork).slice(0, 6) : [];
  } catch {
    return [];
  }
}

export async function GitHubRepos({ t }: { t: Dictionary }) {
  const settings = getSettings();
  const username = settings.github ? usernameFrom(settings.github) : null;
  if (!username) return null;

  const repos = await fetchRepos(username);
  if (repos.length === 0) return null;

  return (
    <section className="mt-16 border-t border-line-soft pt-10">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <p className="mono-label mb-2">GitHub</p>
          <h2 className="text-xl font-semibold">@{username}</h2>
        </div>
        <a
          href={settings.github}
          target="_blank"
          rel="noopener noreferrer"
          className="link-underline text-[12.5px] font-medium"
        >
          {t.ui.viewAll} <span aria-hidden="true">↗</span>
        </a>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {repos.map((repo) => (
          <a
            key={repo.id}
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="card flex flex-col p-4"
          >
            <div className="flex items-start justify-between gap-2">
              <p className="truncate font-mono text-[12.5px] text-white">{repo.name}</p>
              <span aria-hidden="true" className="text-muted-2">
                ↗
              </span>
            </div>
            <p className="mt-2 line-clamp-2 text-[12px] leading-relaxed text-muted">
              {repo.description || "No description provided."}
            </p>
            <div className="mt-auto flex items-center gap-3 pt-3 font-mono text-[10.5px] text-muted-2">
              {repo.language && <span>{repo.language}</span>}
              <span>★ {repo.stargazers_count}</span>
              <span className="ml-auto">{repo.updated_at.slice(0, 10)}</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
