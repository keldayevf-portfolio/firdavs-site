import Link from "next/link";
import { getDictionary } from "@/lib/i18n";
import { listExperiments } from "@/lib/data";
import { ExperimentForm } from "@/components/admin/small-forms";

export default async function AdminExperimentFormPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { t } = await getDictionary();
  const isNew = id === "new";
  const item = isNew ? null : listExperiments().find((row) => row.id === Number(id)) ?? null;

  return (
    <div>
      <Link href="/admin/experiments" className="link-underline mb-5 text-[12px]">
        ← {t.admin.experiments}
      </Link>
      <h1 className="mb-6 text-xl font-semibold">
        {isNew ? t.admin.newExperiment : t.admin.editExperiment}
      </h1>
      <ExperimentForm item={item} t={t} />
    </div>
  );
}
