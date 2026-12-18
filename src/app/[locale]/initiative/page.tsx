import { getTranslations, setRequestLocale } from "next-intl/server";
import PageBanner from "@/components/PageBanner";
import Reveal from "@/components/Reveal";
import { Link } from "@/i18n/navigation";

export default async function PresentationPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Initiative");
  const points = t.raw("presentation.points") as { title: string; text: string }[];

  return (
    <main>
      <PageBanner
        title={t("presentation.title")}
        subtitle={t("presentation.subtitle")}
        back={t("back")}
      />
      <section className="bg-ivoire px-5 pb-24 md:pb-32">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <p className="max-w-3xl font-serif text-2xl leading-snug text-vert md:text-3xl">
              {t("presentation.lead")}
            </p>
          </Reveal>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {points.map((p, i) => (
              <Reveal
                key={i}
                delay={i * 120}
                className="rounded-2xl border border-anthracite/10 bg-white p-6"
              >
                <span className="font-serif text-4xl text-or/80">0{i + 1}</span>
                <h2 className="mt-2 font-serif text-xl text-vert">{p.title}</h2>
                <p className="mt-2 leading-relaxed text-anthracite/80">{p.text}</p>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 flex flex-col gap-3 sm:flex-row">
            <Link href="/initiative/fonctionnement" className="glass-btn">
              {t("how.title")} →
            </Link>
            <Link href="/initiative/formulaire" className="glass-btn glass-btn--gold">
              {t("form.title")}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}