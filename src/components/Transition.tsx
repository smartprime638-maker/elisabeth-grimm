import Image from "next/image";
import { getTranslations } from "next-intl/server";
import Reveal from "./Reveal";
import logo from "@/Assets/logo.png";

export default async function Transition() {
  const t = await getTranslations("Transition");

  return (
    <section
      id="histoire"
      className="scroll-mt-20 bg-ivoire px-5 py-12 text-center md:py-16"
    >
      <Reveal className="mx-auto max-w-xl">
        <div className="mb-4 flex items-center justify-center gap-4">
          <span className="h-px w-10 bg-or md:w-16" />
          <Image src={logo} alt="" className="h-12 w-12 object-contain md:h-14 md:w-14" />
          <span className="h-px w-10 bg-or md:w-16" />
        </div>

        <h2 className="font-serif text-2xl text-vert md:text-4xl">{t("title")}</h2>

        <p className="mt-3 leading-relaxed text-anthracite/80 md:text-lg">{t("text")}</p>

        <a
          href="#extrait"
          className="group mt-4 inline-flex items-center gap-2 border-b border-or pb-0.5 text-sm font-semibold text-vert md:text-base"
        >
          {t("link")}
          <span aria-hidden="true" className="transition-transform group-hover:translate-y-1">
            ↓
          </span>
        </a>
      </Reveal>
    </section>
  );
}