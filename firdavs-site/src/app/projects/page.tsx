import type { Metadata } from "next";
import { getDictionary } from "@/lib/i18n";
import { listProjects } from "@/lib/data";
import { ProjectsExplorer } from "@/components/projects-explorer";
import { GitHubRepos } from "@/components/github-repos";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDictionary();
  return { title: t.projects.title, description: t.projects.sub };
}

export default async function ProjectsPage() {
  const { t } = await getDictionary();
  const projects = listProjects();

  return (
    <div className="container-x pb-10 pt-14 sm:pt-20">
      <header className="mb-12 max-w-3xl">
        <p className="mono-label mb-4">{`01 — ${t.eyebrow.work}`}</p>
        <h1 className="text-[clamp(2.2rem,5vw,3.4rem)] font-semibold leading-[1.05]">
          {t.projects.title}
        </h1>
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted">{t.projects.sub}</p>
      </header>

      <ProjectsExplorer projects={projects} t={t} />

      <GitHubRepos t={t} />
    </div>
  );
}
