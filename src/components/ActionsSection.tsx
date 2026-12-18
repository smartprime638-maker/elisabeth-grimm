import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import Reveal from "./Reveal";
import ActionCarousel from "./ActionCarousel";
import { actions } from "@/data/actions";

export default async function ActionsSection() {
  const t = await getTranslations("Actions");

  return (
    <section id="actions" className="scroll-mt-20 bg-ivoire px-5 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl text-vert md:text-6xl">{t("title")}</h2>
          <p className="mt-4 text-lg text-anthracite/75">{t("intro")}</p>
          <span className="mx-auto mt-8 block h-px w-24 bg-or" />
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {actions.map((a, i) => (
            <Reveal
              key={a.slug}
              delay={i * 150}
              className="group/card overflow-hidden rounded-3xl border border-anthracite/10 bg-white shadow-sm"
            >
              <ActionCarousel images={a.images.slice(0, 3)} label={t(`${a.slug}.title`)} />
              <div className="p-6">
                <h3 className="font-serif text-2xl text-vert">{t(`${a.slug}.title`)}</h3>
                <p className="mt-3 leading-relaxed text-anthracite/80">{t(`${a.slug}.text`)}</p>
                <Link
                  href={`/actions/${a.slug}`}
                  className="group mt-5 inline-flex items-center gap-2 border-b border-or pb-1 font-semibold text-vert"
                >
                  {t("more")}
                  <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}