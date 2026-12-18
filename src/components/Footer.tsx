import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { CONTACT_EMAIL } from "@/data/site";
import logo from "@/Assets/logo.png";

export default async function Footer() {
  const t = await getTranslations("Footer");
  const n = await getTranslations("Nav");
  const a = await getTranslations("Actions");
  const h = await getTranslations("Hero");

  const title = "text-xs font-semibold uppercase tracking-[0.2em] text-or";
  const link = "text-white/80 transition hover:text-white";

  return (
    <footer className="bg-anthracite text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        {/* Marque */}
        <div>
          <Link href="/" className="flex items-center gap-3 font-serif text-2xl">
            <Image
              src={logo}
              alt=""
              className="h-11 w-11 rounded-full bg-white object-contain p-1"
            />
            Elisabeth Grimm
          </Link>
          <p className="mt-4 max-w-xs leading-relaxed text-white/70">{h("subtitle")}</p>
          <Link href="/initiative/formulaire" className="glass-btn glass-btn--gold mt-6">
            {n("submit")}
          </Link>
        </div>

        {/* Découvrir */}
        <nav>
          <h2 className={title}>{t("discover")}</h2>
          <ul className="mt-4 space-y-3">
            <li><Link className={link} href="/">{n("home")}</Link></li>
            <li><Link className={link} href="/#histoire">{n("story")}</Link></li>
            <li><Link className={link} href="/#actions">{a("title")}</Link></li>
            <li><Link className={link} href="/#faq">{n("faq")}</Link></li>
          </ul>
        </nav>

        {/* L'initiative */}
        <nav>
          <h2 className={title}>{t("initiative")}</h2>
          <ul className="mt-4 space-y-3">
            <li><Link className={link} href="/initiative">{n("presentation")}</Link></li>
            <li><Link className={link} href="/initiative/fonctionnement">{n("how")}</Link></li>
            <li><Link className={link} href="/initiative/formulaire">{n("form")}</Link></li>
          </ul>
        </nav>

        {/* Informations */}
        <nav>
          <h2 className={title}>{t("info")}</h2>
          <ul className="mt-4 space-y-3">
            <li><Link className={link} href="/mentions-legales">{t("legalNotice")}</Link></li>
            <li><Link className={link} href="/confidentialite">{t("privacy")}</Link></li>
            {CONTACT_EMAIL && (
              <li>
                <a className={link} href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              </li>
            )}
          </ul>
        </nav>
      </div>

      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-5 py-5 text-center text-sm text-white/60 md:text-left">
          © 2026 Elisabeth Grimm. {t("rights")}
        </p>
      </div>
    </footer>
  );
}