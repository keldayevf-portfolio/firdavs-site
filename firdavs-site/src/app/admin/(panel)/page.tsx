import Link from "next/link";
import { getDictionary } from "@/lib/i18n";
import { dashboardCounts, listMessages } from "@/lib/data";

export default async function AdminDashboardPage() {
  const { t } = await getDictionary();
  const counts = dashboardCounts();
  const messages = listMessages(4);

  const cards = [
    { label: t.admin.projects, value: counts.projects, href: "/admin/projects" },
    { label: t.admin.articles, value: counts.articles, href: "/admin/articles" },
    { label: t.admin.experiments, value: counts.experiments, href: "/admin/experiments" },
    { label: t.admin.messages, value: counts.messages, href: "/admin/messages" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold">{t.admin.welcome}</h1>
        <p className="mt-1.5 text-[13.5px] text-muted">{t.admin.overview}</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <Link key={card.href} href={card.href} className="card p-5">
            <p className="mono-label">{card.label}</p>
            <p className="mt-3 text-3xl font-semibold tabular-nums">{String(card.value).padStart(2, "0")}</p>
            <p className="mt-1 font-mono text-[10.5px] text-muted-2">↗</p>
          </Link>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="surface p-5">
          <div className="mb-4 flex items-center justify-between">
            <p className="mono-label">{t.admin.messages}</p>
            <Link href="/admin/messages" className="link-underline text-[12px]">
              {t.ui.viewAll}
            </Link>
          </div>
          {messages.length === 0 ? (
            <p className="py-6 text-center text-[12.5px] text-muted">{t.admin.noMessages}</p>
          ) : (
            <ul className="divide-y divide-line-soft">
              {messages.map((message) => (
                <li key={message.id} className="py-3 first:pt-0 last:pb-0">
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="text-[13px] font-medium text-white">{message.name}</p>
                    <span className="font-mono text-[10px] text-muted-2">
                      {message.created_at.slice(0, 16)}
                    </span>
                  </div>
                  <p className="mt-1 line-clamp-1 text-[12px] text-muted">{message.message}</p>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="surface p-5">
          <p className="mono-label mb-4">Quick actions</p>
          <div className="grid gap-2">
            {[
              { href: "/admin/projects/new", label: t.admin.newProject },
              { href: "/admin/articles/new", label: t.admin.newArticle },
              { href: "/admin/experiments/new", label: t.admin.newExperiment },
              { href: "/admin/milestones/new", label: t.admin.newMilestone },
              { href: "/admin/settings", label: t.admin.settings },
            ].map((action) => (
              <Link
                key={action.href}
                href={action.href}
                className="flex items-center justify-between rounded-lg border border-line bg-ink-2 px-4 py-2.5 text-[12.5px] text-muted transition hover:border-white/20 hover:text-white"
              >
                {action.label}
                <span aria-hidden="true">＋</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
