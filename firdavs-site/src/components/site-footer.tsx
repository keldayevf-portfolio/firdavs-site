import Link from "next/link";
import { Logo, Wordmark } from "./logo";
import type { Dictionary } from "@/lib/i18n";

export function SiteFooter({
  t,
  settings,
}: {
  t: Dictionary;
  settings: Record<string, string>;
}) {
  const links = [
    { href: "/", label: t.nav.home },
    { href: "/projects", label: t.nav.projects },
    { href: "/lab", label: t.nav.lab },
    { href: "/journal", label: t.nav.journal },
    { href: "/about", label: t.nav.about },
    { href: "/contact", label: t.nav.contact },
    { href: "/resume", label: t.nav.resume },
  ];

  return (
    <footer className="relative mt-24 border-t border-line-soft">
      <div className="container-x py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5">
              <Logo size={30} />
              <Wordmark />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">{t.footer.tagline}</p>
            <p className="mono-label mt-6">{settings.location || "Uzbekistan"}</p>
          </div>

          <div>
            <p className="mono-label mb-4">{t.footer.nav}</p>
            <ul className="grid grid-cols-2 gap-y-2.5">
              {links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mono-label mb-4">{t.footer.connect}</p>
            <ul className="space-y-2.5 text-sm">
              {settings.github && (
                <li>
                  <a
                    href={settings.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted transition-colors hover:text-white"
                  >
                    GitHub ↗
                  </a>
                </li>
              )}
              {settings.telegram && (
                <li>
                  <a
                    href={settings.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted transition-colors hover:text-white"
                  >
                    Telegram ↗
                  </a>
                </li>
              )}
              {settings.phone && (
                <li>
                  <a
                    href={`tel:${settings.phone.replace(/[^\d+]/g, "")}`}
                    className="text-muted transition-colors hover:text-white"
                  >
                    {settings.phone}
                  </a>
                </li>
              )}
              {settings.email && (
                <li>
                  <a
                    href={`mailto:${settings.email}`}
                    className="text-muted transition-colors hover:text-white"
                  >
                    {settings.email}
                  </a>
                </li>
              )}
              {settings.linkedin && (
                <li>
                  <a
                    href={settings.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted transition-colors hover:text-white"
                  >
                    LinkedIn ↗
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line-soft pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[11px] tracking-wide text-muted-2">
            © {new Date().getFullYear()} Firdavs.dev — {t.footer.rights}
          </p>
          <p className="font-mono text-[11px] tracking-wide text-muted-2">{t.footer.built}</p>
        </div>
      </div>
    </footer>
  );
}
