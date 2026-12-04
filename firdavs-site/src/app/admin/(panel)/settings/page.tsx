import { getDictionary } from "@/lib/i18n";
import { getSettings } from "@/lib/data";
import { SettingsForm } from "@/components/admin/small-forms";

export default async function AdminSettingsPage() {
  const { t } = await getDictionary();
  const settings = getSettings();

  return (
    <div>
      <h1 className="mb-6 text-xl font-semibold">{t.admin.settings}</h1>
      <SettingsForm settings={settings} t={t} />
    </div>
  );
}
