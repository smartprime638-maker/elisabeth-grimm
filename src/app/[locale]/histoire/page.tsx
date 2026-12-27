import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import portrait from "@/Assets/histoire.jpeg";
import hero from "@/Assets/hero.png";

export default async function HistoirePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("StoryPage");
  const intro = t.raw("intro") as string[];

  return (
    <main>
      {/* Bandeau avec image de fond */}
      <section className="relative isolate overflow-hidden bg-vert px-5 pb-28 pt-8 text-white md:pb-40">
        <Image
          src={hero}
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-vert/80" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-24 bg-gradient-to-b from-transparent to-ivoire" />

        <div className="mx-auto max-w-6xl">
          <Link href="/" className="glass-btn glass-btn--light !px-4 !py-2">
            <span aria-hidden="true">←</span>
            {t("back")}
          </Link>

          <div className="mt-12 text-center md:mt-16">
            <h1 className="font-serif text-4xl md:text-6xl">{t("title")}</h1>
            <p className="mx-auto mt-4 max-w-xl text-lg text-white/90">{t("subtitle")}</p>
            <span className="mx-auto mt-8 block h-px w-24 bg-or" />
          </div>
        </div>
      </section>

      {/* Contenu */}
      <section className="bg-ivoire px-5 pb-24 md:pb-32">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[340px_1fr] lg:gap-16">
          {/* Portrait fixe pendant la lecture */}
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="relative mx-auto w-full max-w-sm">
              <div className="absolute -bottom-3 -right-3 h-full w-full rounded-2xl border-2 border-or" />
              <Image
                src={portrait}
                alt="Elisabeth Grimm"
                className="relative aspect-[4/5] w-full rounded-2xl object-cover shadow-xl"
              />
            </div>
          </aside>

          {/* Panneau de texte */}
          <article className="rounded-3xl bg-white p-7 shadow-sm md:p-12">
            <p className="font-serif text-2xl leading-snug text-vert md:text-3xl">
              {intro[0]}
            </p>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-anthracite/85">
              {intro.slice(1).map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            {(["s1", "s2", "s3"] as const).map((k, i) => (
              <div key={k} className="mt-14 border-t border-or/40 pt-10">
                <span className="font-serif text-5xl text-or/80">0{i + 1}</span>
                <h2 className="mt-2 font-serif text-2xl text-vert md:text-4xl">
                  {t(`${k}.title`)}
                </h2>
                <div className="mt-5 space-y-5 text-lg leading-relaxed text-anthracite/85">
                  {(t.raw(`${k}.p`) as string[]).map((p, j) => (
                    <p key={j}>{p}</p>
                  ))}
                </div>
              </div>
            ))}

            {/* Phrase finale et signature */}
            <div className="mt-14 rounded-2xl bg-vert p-7 text-white md:p-10">
              <p className="font-serif text-2xl leading-snug md:text-3xl">{t("closing")}</p>
              <p className="mt-6 font-serif text-2xl text-or">Elisabeth Grimm</p>
            </div>

            {/* Les deux boutons */}
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link href="/initiative" className="glass-btn">
                {t("btnInitiative")}
              </Link>
              <Link href="/#actions" className="glass-btn glass-btn--gold">
                {t("btnActions")}
              </Link>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}