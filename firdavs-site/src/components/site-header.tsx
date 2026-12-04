"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo, Wordmark } from "./logo";
import type { Dictionary, Lang } from "@/lib/i18n";

export function SiteHeader({ lang, t }: { lang: Lang; t: Dictionary }) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const links = [
    { href: "/", label: t.nav.home },
    { href: "/projects", label: t.nav.projects },
    { href: "/lab", label: t.nav.lab },
    { href: "/journal", label: t.nav.journal },
    { href: "/about", label: t.nav.about },
    { href: "/contact", label: t.nav.contact },
  ];

  const switchLang = (next: Lang) => {
    document.cookie = `firdavs_lang=${next}; path=/; max-age=31536000; samesite=lax`;
    router.refresh();
  };

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        scrolled ? "border-line bg-ink/85 backdrop-blur-xl" : "border-transparent bg-ink/40 backdrop-blur-sm"
      }`}
    >
      <div className="container-x flex h-[68px] items-center justify-between gap-4">
        <Link href="/" className="group flex items-center gap-2.5" aria-label="Firdavs.dev — home">
          <Logo size={32} className="transition-transform duration-300 group-hover:rotate-[-4deg]" />
          <Wordmark />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`relative rounded-full px-3.5 py-2 text-[13.5px] transition-colors ${
                isActive(link.href) ? "text-white" : "text-muted hover:text-white"
              }`}
            >
              {link.label}
              {isActive(link.href) && (
                <span className="absolute inset-x-3.5 -bottom-px h-px bg-accent/70" />
              )}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div
            className="flex items-center rounded-full border border-line bg-white/[0.03] p-0.5"
            role="group"
            aria-label={t.ui.language}
          >
            {(["en", "uz"] as Lang[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => switchLang(code)}
                aria-pressed={lang === code}
                className={`rounded-full px-2 py-1 font-mono text-[10.5px] uppercase tracking-widest transition sm:px-2.5 sm:text-[11px] ${
                  lang === code ? "bg-white/10 text-white" : "text-muted-2 hover:text-white"
                }`}
              >
                {code}
              </button>
            ))}
          </div>

          <Link href="/resume" className="btn hidden h-9 px-4 text-[13px] md:inline-flex">
            {t.nav.resume}
          </Link>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-label={open ? t.ui.close : t.ui.menu}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-white lg:hidden"
          >
            <span className="sr-only">{open ? t.ui.close : t.ui.menu}</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              {open ? (
                <path d="M3 3L13 13M13 3L3 13" stroke="currentColor" strokeWidth="1.4" />
              ) : (
                <path d="M2 5h12M2 11h12" stroke="currentColor" strokeWidth="1.4" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="fixed inset-x-0 top-[68px] bottom-0 z-40 overflow-y-auto border-t border-line bg-ink/97 px-5 pb-10 pt-6 backdrop-blur-xl lg:hidden">
          <nav className="flex flex-col" aria-label="Mobile">
            {links.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center justify-between border-b border-line-soft py-4 text-lg ${
                  isActive(link.href) ? "text-accent" : "text-white"
                }`}
              >
                {link.label}
                <span className="font-mono text-[11px] text-muted-2">0{index + 1}</span>
              </Link>
            ))}
            <Link
              href="/resume"
              className="flex items-center justify-between border-b border-line-soft py-4 text-lg text-white"
            >
              {t.nav.resume}
              <span className="font-mono text-[11px] text-muted-2">07</span>
            </Link>
          </nav>
          <div className="mt-8 flex items-center justify-between">
            <span className="mono-label">{t.ui.language}</span>
            <div className="flex items-center rounded-full border border-line bg-white/[0.03] p-0.5">
              {(["en", "uz"] as Lang[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => switchLang(code)}
                  className={`rounded-full px-4 py-1.5 font-mono text-[11px] uppercase tracking-widest transition ${
                    lang === code ? "bg-white/10 text-white" : "text-muted-2"
                  }`}
                >
                  {code === "en" ? "English" : "O‘zbek"}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
