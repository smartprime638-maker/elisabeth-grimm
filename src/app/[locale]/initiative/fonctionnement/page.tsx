import { getTranslations, setRequestLocale } from "next-intl/server";
import PageBanner from "@/components/PageBanner";
import Reveal from "@/components/Reveal";
import { Link } from "@/i18n/navigation";

export default async function HowPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Initiative");
  const steps = t.raw("how.steps") as { title: string; text: string }[];

  return (
    <main>
      <PageBanner title={t("how.title")} subtitle={t("how.subtitle")} back={t("back")} />
      <section className="bg-ivoire px-5 pb-24 md:pb-32">
        <div className="mx-auto max-w-3xl">
          <ol className="relative border-l-2 border-or/50 pl-8">
            {steps.map((s, i) => (
              <li key={i} className="relative pb-10 last:pb-0">
                <span className="absolute -left-[3.2rem] top-0 flex h-9 w-9 items-center justify-center rounded-full bg-vert font-serif text-or">
                  {i + 1}
                </span>
                <Reveal>
                  <h2 className="font-serif text-2xl text-vert">{s.title}</h2>
                  <p className="mt-2 text-lg leading-relaxed text-anthracite/80">{s.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>

          <Reveal className="mt-12 rounded-2xl border border-or/50 bg-white p-6">
            <h2 className="font-serif text-xl text-vert">{t("how.noteTitle")}</h2>
            <p className="mt-2 leading-relaxed text-anthracite/80">{t("how.note")}</p>
          </Reveal>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href="/initiative/formulaire" className="glass-btn">
              {t("form.title")} →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}