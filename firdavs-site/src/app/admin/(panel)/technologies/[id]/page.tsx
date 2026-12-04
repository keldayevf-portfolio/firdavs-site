import Link from "next/link";
import { getDictionary } from "@/lib/i18n";
import { listTechnologies } from "@/lib/data";
import { TechnologyForm } from "@/components/admin/small-forms";

export default async function AdminTechnologyFormPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { t } = await getDictionary();
  const isNew = id === "new";
  const item = isNew ? null : listTechnologies().find((row) => row.id === Number(id)) ?? null;

  return (
    <div>
      <Link href="/admin/technologies" className="link-underline mb-5 text-[12px]">
        ← {t.admin.technologies}
      </Link>
      <h1 className="mb-6 text-xl font-semibold">
        {isNew ? t.admin.newTechnology : t.admin.editTechnology}
      </h1>
      <TechnologyForm item={item} t={t} />
    </div>
  );
}
