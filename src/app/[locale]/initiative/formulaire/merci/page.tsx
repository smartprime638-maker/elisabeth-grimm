import { getTranslations, setRequestLocale } from "next-intl/server";
import PageBanner from "@/components/PageBanner";
import SentGuard from "@/components/SentGuard";
import { Link } from "@/i18n/navigation";

export default async function ThanksPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Thanks");

  return (
    <SentGuard>
      <main>
        <PageBanner title={t("title")} subtitle={t("subtitle")} back={t("home")} />
        <section className="bg-ivoire px-5 pb-24 md:pb-32">
          <div className="mx-auto max-w-2xl rounded-3xl bg-white p-8 text-center shadow-sm md:p-12">
            <span
              aria-hidden="true"
              className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-vert text-3xl text-or"
            >
              ✓
            </span>
            <p className="mt-6 text-lg leading-relaxed text-anthracite/80">{t("text")}</p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/" className="glass-btn">{t("home")}</Link>
              <Link href="/#faq" className="glass-btn glass-btn--gold">{t("faq")}</Link>
            </div>
          </div>
        </section>
      </main>
    </SentGuard>
  );
}