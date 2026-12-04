import type { Metadata } from "next";
import Link from "next/link";
import { getDictionary } from "@/lib/i18n";
import { Logo } from "@/components/logo";
import { LoginForm } from "./login-form";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { t } = await getDictionary();
  const { next } = await searchParams;

  return (
    <div className="relative flex min-h-[calc(100vh-68px)] items-center justify-center overflow-hidden px-5 py-16">
      <div className="bg-aura" aria-hidden="true" />
      <div className="bg-grid" aria-hidden="true" />
      <div className="relative w-full max-w-sm">
        <div className="mb-8 flex flex-col items-center text-center">
          <Logo size={44} />
          <h1 className="mt-5 text-xl font-semibold">{t.admin.loginTitle}</h1>
          <p className="mt-2 text-[13px] text-muted">{t.admin.loginSub}</p>
        </div>

        <div className="surface p-6">
          <LoginForm
            next={next ?? "/admin"}
            labels={{
              password: t.admin.password,
              signIn: t.admin.signIn,
              signingIn: t.admin.signingIn,
              invalid: t.admin.invalidPassword,
              tooMany: t.admin.tooMany,
            }}
          />
        </div>

        <p className="mt-6 text-center first-letter:uppercase">
          <Link href="/" className="link-underline text-[12px]">
            ← Firdavs.dev
          </Link>
        </p>
      </div>
    </div>
  );
}
