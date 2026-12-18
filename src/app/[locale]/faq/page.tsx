import { getTranslations, setRequestLocale } from "next-intl/server";
import PageBanner from "@/components/PageBanner";
import Reveal from "@/components/Reveal";
import { Link } from "@/i18n/navigation";

type Item = { cat: string; q: string; a: string };

export default async function FaqPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Faq");
  const items = t.raw("items") as Item[];

  return (
    <main>
      <PageBanner title={t("title")} subtitle={t("subtitle")} back={t("back")} />

      <section className="bg-ivoire px-5 pb-24 md:pb-32">
        <div className="mx-auto max-w-3xl space-y-4">
          {items.map((it, i) => (
            <Reveal key={i} delay={i * 80}>
              <details className="group rounded-2xl border border-anthracite/10 bg-white open:border-or/60 open:shadow-sm">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-left marker:hidden md:p-6 [&::-webkit-details-marker]:hidden">
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-or">
                      {it.cat}
                    </span>
                    <span className="mt-1 block font-serif text-xl text-vert md:text-2xl">
                      {it.q}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-vert text-xl text-or transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="px-5 pb-6 leading-relaxed text-anthracite/80 md:px-6">{it.a}</p>
              </details>
            </Reveal>
          ))}
        </div>

        {/* Appel à l'action */}
        <Reveal className="mx-auto mt-16 max-w-3xl rounded-3xl bg-vert p-8 text-center text-white md:p-12">
          <h2 className="font-serif text-2xl md:text-4xl">{t("ctaTitle")}</h2>
          <p className="mx-auto mt-3 max-w-xl text-white/85">{t("ctaText")}</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/initiative/fonctionnement" className="glass-btn glass-btn--light">
              {t("ctaHow")}
            </Link>
            <Link href="/initiative/formulaire" className="glass-btn glass-btn--gold">
              {t("ctaForm")}
            </Link>
          </div>
        </Reveal>
      </section>
    </main>
  );
}