import type { Metadata, Viewport } from "next";
import "./globals.css";
import { dictionaries, getLang } from "@/lib/i18n";
import { getSettings } from "@/lib/data";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PwaRegister } from "@/components/pwa-register";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  const t = dictionaries[lang];
  return {
    metadataBase: new URL(process.env.SITE_URL || "http://localhost:3000"),
    title: {
      default: t.meta.title,
      template: "%s · Firdavs.dev",
    },
    description: t.meta.description,
    applicationName: "Firdavs.dev",
    authors: [{ name: "Firdavs" }],
    keywords: [
      "Firdavs",
      "software engineer",
      "developer portfolio",
      "Next.js",
      "Python",
      "C++",
      "Uzbekistan developer",
    ],
    openGraph: {
      title: t.meta.title,
      description: t.meta.description,
      siteName: "Firdavs.dev",
      type: "website",
      locale: lang === "uz" ? "uz_UZ" : "en_US",
    },
    twitter: { card: "summary_large_image", title: t.meta.title, description: t.meta.description },
    robots: { index: true, follow: true },
    manifest: "/manifest.webmanifest",
    icons: {
      icon: [
        { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
        { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      ],
      apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
      shortcut: "/icons/icon-192.png",
    },
    appleWebApp: {
      capable: true,
      title: "Firdavs.dev",
      statusBarStyle: "black-translucent",
    },
    alternates: { canonical: "/" },
  };
}

export const viewport: Viewport = {
  themeColor: "#07080a",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const lang = await getLang();
  const t = dictionaries[lang];
  let settings: Record<string, string> = {};
  try {
    settings = getSettings();
  } catch {
    settings = {};
  }

  return (
    <html lang={lang === "uz" ? "uz" : "en"} className="dark">
      <body className="min-h-screen bg-ink text-white antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-ink"
        >
          {lang === "uz" ? "Asosiy kontentga o‘tish" : "Skip to content"}
        </a>
        <SiteHeader lang={lang} t={t} />
        <main id="main" className="relative">
          {children}
        </main>
        <SiteFooter t={t} settings={settings} />
        <PwaRegister />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Firdavs",
              jobTitle: "Software Engineering Student & Developer",
              url: process.env.SITE_URL || "http://localhost:3000",
              sameAs: [settings.github, settings.telegram, settings.linkedin].filter(Boolean),
            }),
          }}
        />
      </body>
    </html>
  );
}
