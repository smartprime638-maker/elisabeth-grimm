import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import Reveal from "./Reveal";

const items = [
  { key: "presentation", href: "/initiative" },
  { key: "how", href: "/initiative/fonctionnement" },
  { key: "form", href: "/initiative/formulaire" },
] as const;

export default async function InitiativeSection() {
  const t = await getTranslations("Initiative");

  return (
    <>
      {/* Petite transition */}
      <div id="initiative" className="scroll-mt-20 bg-ivoire px-5 py-10 text-center md:py-12">
        <Reveal className="mx-auto max-w-xl">
          <div className="mb-3 flex items-center justify-center gap-4">
            <span className="h-px w-10 bg-or md:w-16" />
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-or">
              {t("kicker")}
            </span>
            <span className="h-px w-10 bg-or md:w-16" />
          </div>
          <p className="font-serif text-2xl text-vert md:text-3xl">{t("transition")}</p>
        </Reveal>
      </div>

      {/* Les trois extraits */}
      <section className="relative isolate overflow-hidden bg-vert px-5 py-16 md:py-24">
        <div className="pointer-events-none absolute -left-24 top-10 -z-10 h-96 w-96 rounded-full bg-or/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 right-0 -z-10 h-96 w-96 rounded-full bg-white/10 blur-3xl" />

        <div className="mx-auto max-w-6xl">
          <Reveal className="mx-auto max-w-2xl text-center text-white">
            <h2 className="font-serif text-3xl md:text-5xl">{t("title")}</h2>
            <span className="mx-auto mt-6 block h-px w-24 bg-or" />
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {items.map((it, i) => (
              <Reveal
                key={it.key}
                delay={i * 150}
                className="glass-panel flex flex-col p-7 text-white"
              >
                <span className="font-serif text-5xl text-or">0{i + 1}</span>
                <h3 className="mt-3 font-serif text-2xl">{t(`${it.key}.title`)}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-white/85">
                  {t(`${it.key}.excerpt`)}
                </p>
                <Link
                  href={it.href}
                  className="group mt-6 inline-flex w-fit items-center gap-2 border-b border-or pb-0.5 font-semibold"
                >
                  {t("more")}
                  <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}