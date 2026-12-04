import { redirect } from "next/navigation";
import Link from "next/link";
import { isAuthenticated } from "@/lib/auth";
import { getDictionary } from "@/lib/i18n";
import { Logo } from "@/components/logo";
import { logoutAction } from "../actions";
import { AdminNav } from "@/components/admin/admin-nav";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default async function AdminPanelLayout({ children }: { children: React.ReactNode }) {
  if (!(await isAuthenticated())) redirect("/admin/login");
  const { t } = await getDictionary();

  return (
    <div className="container-x py-8 sm:py-10">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <Link href="/admin" className="flex items-center gap-2.5">
          <Logo size={30} />
          <span className="text-[14px] font-semibold tracking-tight">
            Firdavs<span className="text-accent">.dev</span>
          </span>
          <span className="ml-1 rounded-full border border-accent/25 bg-accent/10 px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-accent">
            admin
          </span>
        </Link>
        <div className="flex items-center gap-2">
          <Link href="/" className="btn h-9 px-4 text-[12.5px]">
            {t.admin.viewSite} ↗
          </Link>
          <form action={logoutAction}>
            <button type="submit" className="btn h-9 px-4 text-[12.5px] text-muted">
              {t.admin.logout}
            </button>
          </form>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[210px_1fr]">
        <AdminNav
          labels={{
            dashboard: t.admin.dashboard,
            projects: t.admin.projects,
            articles: t.admin.articles,
            experiments: t.admin.experiments,
            technologies: t.admin.technologies,
            milestones: t.admin.milestones,
            messages: t.admin.messages,
            settings: t.admin.settings,
          }}
        />
        <div className="min-w-0">
          <div className="mb-6 flex items-center gap-2 border-b border-line-soft pb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-accent dot-live" />
            <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-muted-2">
              {t.admin.protectedNote}
            </p>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
