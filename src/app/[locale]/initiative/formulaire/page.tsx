import { getTranslations, setRequestLocale } from "next-intl/server";
import PageBanner from "@/components/PageBanner";
import ApplicationForm from "@/components/ApplicationForm";

export default async function FormPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Initiative");
  const f = await getTranslations("Form");

  return (
    <main>
      <PageBanner title={t("form.title")} subtitle={t("form.subtitle")} back={t("back")} />
      <section className="bg-ivoire px-5 pb-24 md:pb-32">
        <div className="mx-auto max-w-2xl">
          <p className="text-lg leading-relaxed text-anthracite/80">{f("intro")}</p>
          <div className="mt-8 rounded-3xl bg-white p-6 shadow-sm md:p-10">
            <ApplicationForm />
          </div>
        </div>
      </section>
    </main>
  );
}