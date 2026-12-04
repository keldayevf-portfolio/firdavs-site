import Link from "next/link";
import { getDictionary } from "@/lib/i18n";
import { listExperiments } from "@/lib/data";
import { deleteExperiment } from "../../actions";
import { ConfirmButton } from "@/components/admin/confirm-button";

export default async function AdminExperimentsPage() {
  const { t } = await getDictionary();
  const experiments = listExperiments();

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold">{t.admin.experiments}</h1>
          <p className="mt-1 font-mono text-[11px] text-muted-2">{experiments.length} items</p>
        </div>
        <Link href="/admin/experiments/new" className="btn btn-primary h-9 px-4 text-[12.5px]">
          ＋ {t.admin.newExperiment}
        </Link>
      </div>

      {experiments.length === 0 ? (
        <div className="surface px-6 py-14 text-center text-[13px] text-muted">{t.admin.empty}</div>
      ) : (
        <div className="surface divide-y divide-line-soft overflow-hidden">
          {experiments.map((experiment) => (
            <div key={experiment.id} className="flex flex-wrap items-center gap-4 p-4">
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13.5px] font-medium text-white">{experiment.title}</p>
                <p className="font-mono text-[10.5px] text-muted-2">
                  {experiment.status} · {experiment.tags.join(", ") || "—"}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Link href={`/admin/experiments/${experiment.id}`} className="btn h-8 px-3 text-[11.5px]">
                  {t.admin.edit}
                </Link>
                <form action={deleteExperiment}>
                  <input type="hidden" name="id" value={experiment.id} />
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
