import Link from "next/link";
import { getDictionary } from "@/lib/i18n";
import { listMilestones } from "@/lib/data";
import { MilestoneForm } from "@/components/admin/small-forms";

export default async function AdminMilestoneFormPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { t } = await getDictionary();
  const isNew = id === "new";
  const item = isNew ? null : listMilestones().find((row) => row.id === Number(id)) ?? null;

  return (
    <div>
      <Link href="/admin/milestones" className="link-underline mb-5 text-[12px]">
        ← {t.admin.milestones}
      </Link>
      <h1 className="mb-6 text-xl font-semibold">
        {isNew ? t.admin.newMilestone : t.admin.editMilestone}
      </h1>
      <MilestoneForm item={item} t={t} />
    </div>
  );
}
