import Link from "next/link";
import { getDictionary } from "@/lib/i18n";

export default async function NotFound() {
  const { t } = await getDictionary();
  return (
    <div className="container-x flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-accent">404</p>
      <h1 className="mt-4 text-3xl font-semibold sm:text-4xl">{t.errors.notFound}</h1>
      <p className="mt-3 max-w-md text-sm text-muted">{t.errors.notFoundSub}</p>
      <Link href="/" className="btn btn-primary mt-8 h-10 px-5">
        {t.errors.goHome}
      </Link>
    </div>
  );
}
