import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import Reveal from "./Reveal";
import portrait from "@/Assets/portrait.jpeg";

export default async function StoryExcerpt() {
  const t = await getTranslations("Story");

  return (
    <section
      id="extrait"
      className="relative isolate scroll-mt-20 overflow-hidden bg-vert px-5 py-20 md:py-32"
    >
      {/* Fond : la même photo, très floue, pour donner de la matière au verre */}
      <Image
        src={portrait}
        alt=""
        aria-hidden="true"
        fill
        sizes="100vw"
        className="-z-20 scale-125 object-cover opacity-60 blur-3xl"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-vert/90 via-vert/70 to-black/60" />
      <div className="pointer-events-none absolute -right-24 top-10 -z-10 h-96 w-96 rounded-full bg-or/25 blur-3xl" />

      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[380px_1fr] md:gap-16">
        {/* Portrait net, dans son format d'origine */}
        <Reveal>
          <div className="relative mx-auto w-full max-w-sm">
            <div className="absolute -bottom-3 -right-3 h-full w-full rounded-[2rem] border-2 border-or" />
            <Image
              src={portrait}
              alt="Elisabeth Grimm"
              sizes="(min-width: 768px) 380px, 90vw"
              className="relative aspect-[4/5] w-full rounded-[2rem] object-cover shadow-2xl"
            />
          </div>
        </Reveal>

        {/* Panneau de verre (inchangé) */}
        <Reveal
          delay={200}
          className="glass-panel space-y-5 p-6 text-lg leading-relaxed text-white md:p-10"
        >
          <p>{t("p1")}</p>
          <p>{t("p2")}</p>
          <p>{t("p3")}</p>
          <Link href="/histoire" className="glass-btn glass-btn--gold mt-2">
            {t("link")}
          </Link>
        </Reveal>
      </div>
    </section>
  );
}