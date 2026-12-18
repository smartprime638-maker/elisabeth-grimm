import Transition from "@/components/Transition";
import StoryExcerpt from "@/components/StoryExcerpt";
import ActionsSection from "@/components/ActionsSection";
import InitiativeSection from "@/components/InitiativeSection";
import FaqSection from "@/components/FaqSection";
import Reveal from "@/components/Reveal";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import hero from "@/Assets/hero.png";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Hero");

  return (
    <main>
      {/* 1. Hero plein écran */}
      <section className="relative isolate flex min-h-[calc(100svh-4.25rem)] items-end overflow-hidden bg-vert text-white">
        <Image
          src={hero}
          alt=""
          fill
          priority
          sizes="100vw"
          className="kenburns -z-20 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-vert/95 via-vert/45 to-vert/15" />

        <div className="relative mx-auto w-full max-w-6xl px-5 pb-28 pt-32 md:pb-36">
          <Reveal>
            <h1 className="max-w-4xl font-serif text-5xl leading-[1.05] sm:text-6xl md:text-8xl">
              {t("title")}
            </h1>
            <p className="mt-6 max-w-xl text-lg text-white/90 md:text-xl">{t("subtitle")}</p>
          </Reveal>

          <Reveal delay={250}>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a href="#histoire" className="glass-btn glass-btn--light">
                {t("storyBtn")}
              </a>
              <a href="#initiative" className="glass-btn glass-btn--gold">
                {t("initiativeBtn")}
              </a>
            </div>
          </Reveal>
        </div>

        <a
          href="#histoire"
          aria-label="Scroll"
          className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/80"
        >
          <span className="bob block text-3xl">↓</span>
        </a>
      </section>

      {/* 2. Transition */}
      <Transition />

      {/* 3. Mon histoire (extrait) */}
      <StoryExcerpt />

      {/* 4. Actions solidaires */}
      <ActionsSection />

      {/* 5. L'initiative (petite transition + 3 extraits) */}
      <InitiativeSection />

      {/* 6. FAQ */}
      <FaqSection />
    </main>
  );
}