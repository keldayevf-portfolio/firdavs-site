import Link from "next/link";
import { getDictionary } from "@/lib/i18n";
import { listTechnologies } from "@/lib/data";
import { deleteTechnology } from "../../actions";
import { ConfirmButton } from "@/components/admin/confirm-button";

export default async function AdminTechnologiesPage() {
  const { t } = await getDictionary();
  const technologies = listTechnologies();

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold">{t.admin.technologies}</h1>
          <p className="mt-1 font-mono text-[11px] text-muted-2">{technologies.length} items</p>
        </div>
        <Link href="/admin/technologies/new" className="btn btn-primary h-9 px-4 text-[12.5px]">
          ＋ {t.admin.newTechnology}
        </Link>
      </div>

      <div className="surface divide-y divide-line-soft overflow-hidden">
        {technologies.map((tech) => (
          <div key={tech.id} className="flex flex-wrap items-center gap-4 p-4">
            <div className="min-w-0 flex-1">
              <p className="text-[13.5px] font-medium text-white">
                {tech.name}
                <span className="ml-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-2">
                  {tech.level}
                </span>
              </p>
              <p className="truncate text-[12px] text-muted">{tech.note}</p>
            </div>
            <div className="flex items-center gap-2">
              <Link href={`/admin/technologies/${tech.id}`} className="btn h-8 px-3 text-[11.5px]">
                {t.admin.edit}
              </Link>
              <form action={deleteTechnology}>
                <input type="hidden" name="id" value={tech.id} />
                <ConfirmButton label={t.admin.delete} message={t.admin.confirmDelete} />
              </form>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
