import type { Metadata } from "next";
import { getDictionary } from "@/lib/i18n";
import { getSettings } from "@/lib/data";
import { ContactForm } from "@/components/contact-form";
import { Reveal } from "@/components/reveal";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDictionary();
  return { title: t.contact.title, description: t.contact.sub };
}

export default async function ContactPage() {
  const { t } = await getDictionary();
  const settings = getSettings();

  const channels = [
    {
      label: "Telegram",
      href: settings.telegram,
      handle: settings.telegram ? settings.telegram.replace(/^https?:\/\/t\.me\//, "@") : "",
    },
    {
      label: "Phone",
      href: settings.phone ? `tel:${settings.phone.replace(/[^\d+]/g, "")}` : "",
      handle: settings.phone,
    },
    { label: "GitHub", href: settings.github, handle: settings.github?.replace(/^https?:\/\/(www\.)?github\.com\//, "@") ?? "" },
    { label: "Email", href: settings.email ? `mailto:${settings.email}` : "", handle: settings.email },
    {
      label: "LinkedIn",
      href: settings.linkedin,
      handle: settings.linkedin?.replace(/^https?:\/\/(www\.)?linkedin\.com\/in\//, "in/") ?? "",
    },
  ].filter((channel) => Boolean(channel.href));

  return (
    <div className="pb-10">
      <header className="relative overflow-hidden border-b border-line-soft">
        <div className="bg-aura" aria-hidden="true" />
        <div className="container-x relative py-16 sm:py-20">
          <p className="mono-label mb-4">{`06 — ${t.eyebrow.contact}`}</p>
          <h1 className="text-[clamp(2.3rem,5.5vw,3.8rem)] font-semibold leading-[1.04]">
            {t.contact.title}
            <span className="text-accent">.</span>
          </h1>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted">{t.contact.sub}</p>
        </div>
      </header>

      <div className="container-x grid gap-10 py-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <Reveal>
          <section className="surface p-6 sm:p-8">
            <ContactForm t={t} />
          </section>
        </Reveal>

        <Reveal delay={80}>
          <aside>
            <p className="mono-label mb-2">{t.contact.direct}</p>
            <p className="mb-6 text-[13.5px] leading-relaxed text-muted">{t.contact.directSub}</p>

            <ul className="divide-y divide-line-soft border-y border-line-soft">
              {channels.map((channel) => (
                <li key={channel.label}>
                  <a
                    href={channel.href}
                    target={channel.href?.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 py-4"
                  >
                    <span className="text-[13.5px] font-medium text-white">{channel.label}</span>
                    <span className="flex items-center gap-3 font-mono text-[11.5px] text-muted transition-colors group-hover:text-accent">
                      {channel.handle}
                      <span aria-hidden="true">↗</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-8 rounded-xl border border-line bg-panel/40 p-5">
              <p className="mono-label mb-2">{t.admin.location}</p>
              <p className="text-[13.5px] text-white">{settings.location || "Uzbekistan"}</p>
              <p className="mt-1 text-[12px] text-muted">{t.home.badge}</p>
            </div>
          </aside>
        </Reveal>
      </div>
    </div>
  );
}
