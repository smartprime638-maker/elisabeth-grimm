import { getTranslations } from "next-intl/server";
import PageBanner from "./PageBanner";
import Reveal from "./Reveal";

type Section = { title: string; p: string[] };

export default async function LegalContent({ ns }: { ns: "Legal" | "Privacy" }) {
  const t = await getTranslations(ns);
  const sections = t.raw("sections") as Section[];

  return (
    <main>
      <PageBanner title={t("title")} subtitle={t("subtitle")} back={t("back")} />
      <section className="bg-ivoire px-5 pb-24 md:pb-32">
        <div className="mx-auto max-w-3xl space-y-6">
          {sections.map((s, i) => (
            <Reveal
              key={i}
              className="rounded-2xl border border-anthracite/10 bg-white p-6 md:p-8"
            >
              <h2 className="font-serif text-xl text-vert md:text-2xl">
                <span className="mr-3 text-or">0{i + 1}</span>
                {s.title}
              </h2>
              <div className="mt-3 space-y-3 leading-relaxed text-anthracite/80">
                {s.p.map((p, j) => (
                  <p key={j}>{p}</p>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}