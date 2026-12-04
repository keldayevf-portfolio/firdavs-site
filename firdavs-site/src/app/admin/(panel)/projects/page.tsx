import Link from "next/link";
import { getDictionary } from "@/lib/i18n";
import { listProjects } from "@/lib/data";
import { deleteProject } from "../../actions";
import { ConfirmButton } from "@/components/admin/confirm-button";

export default async function AdminProjectsPage() {
  const { t } = await getDictionary();
  const projects = listProjects();

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold">{t.admin.projects}</h1>
          <p className="mt-1 font-mono text-[11px] text-muted-2">{projects.length} items</p>
        </div>
        <Link href="/admin/projects/new" className="btn btn-primary h-9 px-4 text-[12.5px]">
          ＋ {t.admin.newProject}
        </Link>
      </div>

      {projects.length === 0 ? (
        <div className="surface px-6 py-14 text-center text-[13px] text-muted">{t.admin.empty}</div>
      ) : (
        <div className="surface divide-y divide-line-soft overflow-hidden">
          {projects.map((project) => (
            <div key={project.id} className="flex flex-wrap items-center gap-4 p-4">
              <div className="flex min-w-0 flex-1 items-center gap-3">
                <div className="h-10 w-14 shrink-0 overflow-hidden rounded-md border border-line bg-ink-2">
                  {project.image_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={project.image_url} alt="" className="h-full w-full object-cover" />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center font-mono text-[9px] text-muted-2">
                      FD
                    </div>
                  )}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-[13.5px] font-medium text-white">{project.title}</p>
                  <p className="font-mono text-[10.5px] text-muted-2">
                    /{project.slug} · {project.category} · {project.status}
                    {project.featured === 1 && " · ★"}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Link href={`/projects/${project.slug}`} className="btn h-8 px-3 text-[11.5px]">
                  {t.admin.viewSite}
                </Link>
                <Link href={`/admin/projects/${project.id}`} className="btn h-8 px-3 text-[11.5px]">
                  {t.admin.edit}
                </Link>
                <form action={deleteProject}>
                  <input type="hidden" name="id" value={project.id} />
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
