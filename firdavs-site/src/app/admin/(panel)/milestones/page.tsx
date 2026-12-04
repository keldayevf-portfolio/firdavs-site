import Link from "next/link";
import { getDictionary } from "@/lib/i18n";
import { listMilestones } from "@/lib/data";
import { deleteMilestone } from "../../actions";
import { ConfirmButton } from "@/components/admin/confirm-button";

export default async function AdminMilestonesPage() {
  const { t } = await getDictionary();
  const milestones = listMilestones();

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold">{t.admin.milestones}</h1>
          <p className="mt-1 font-mono text-[11px] text-muted-2">{milestones.length} items</p>
        </div>
        <Link href="/admin/milestones/new" className="btn btn-primary h-9 px-4 text-[12.5px]">
          ＋ {t.admin.newMilestone}
        </Link>
      </div>

      <div className="surface divide-y divide-line-soft overflow-hidden">
        {milestones.map((milestone) => (
          <div key={milestone.id} className="flex flex-wrap items-center gap-4 p-4">
            <div className="min-w-0 flex-1">
              <p className="text-[13.5px] font-medium text-white">
                <span className="mr-2 font-mono text-[11px] text-accent">{milestone.period}</span>
                {milestone.title}
              </p>
              <p className="truncate text-[12px] text-muted">{milestone.description}</p>
            </div>
            <div className="flex items-center gap-2">
              <Link href={`/admin/milestones/${milestone.id}`} className="btn h-8 px-3 text-[11.5px]">
                {t.admin.edit}
              </Link>
              <form action={deleteMilestone}>
                <input type="hidden" name="id" value={milestone.id} />
                <ConfirmButton label={t.admin.delete} message={t.admin.confirmDelete} />
              </form>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
