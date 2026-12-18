import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import Reveal from "./Reveal";

type Item = { cat: string; q: string; a: string };

export default async function FaqSection() {
  const t = await getTranslations("Faq");
  const items = t.raw("items") as Item[];

  return (
    <section id="faq" className="scroll-mt-20 bg-ivoire px-5 py-16 md:py-24">
      <div className="mx-auto max-w-3xl">
        <Reveal className="text-center">
          <h2 className="font-serif text-3xl text-vert md:text-5xl">{t("title")}</h2>
          <p className="mx-auto mt-3 max-w-xl text-anthracite/75 md:text-lg">{t("subtitle")}</p>
          <span className="mx-auto mt-6 block h-px w-24 bg-or" />
        </Reveal>

        <div className="mt-10 space-y-4">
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

        {/* Appel à l'action final */}
        <Reveal className="mt-14 rounded-3xl bg-vert p-8 text-center text-white md:p-10">
          <h3 className="font-serif text-2xl md:text-3xl">{t("ctaTitle")}</h3>
          <p className="mx-auto mt-3 max-w-xl text-white/85">{t("ctaText")}</p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/initiative/fonctionnement" className="glass-btn glass-btn--light">
              {t("ctaHow")}
            </Link>
            <Link href="/initiative/formulaire" className="glass-btn glass-btn--gold">
              {t("ctaForm")}
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}