import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary } from "@/lib/i18n";
import { getProjectById } from "@/lib/data";
import { ProjectForm } from "@/components/admin/project-form";

export default async function AdminProjectFormPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { t } = await getDictionary();
  const isNew = id === "new";
  const project = isNew ? null : getProjectById(Number(id));
  if (!isNew && !project) notFound();

  return (
    <div>
      <Link href="/admin/projects" className="link-underline mb-5 text-[12px]">
        ← {t.admin.projects}
      </Link>
      <h1 className="mb-6 text-xl font-semibold">
        {isNew ? t.admin.newProject : t.admin.editProject}
      </h1>
      <ProjectForm project={project} t={t} />
    </div>
  );
}
