"use client";

import { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import CountrySelector from "./CountrySelector";
import logo from "@/Assets/logo.png";

export default function Header() {
  const t = useTranslations("Nav");
  const [menu, setMenu] = useState(false);
  const [sub, setSub] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-anthracite/10 bg-ivoire/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-6 px-5 py-3">
          <Link href="/" className="mr-auto flex items-center gap-3 font-serif text-xl text-vert">
            <Image src={logo} alt="" className="h-10 w-10 object-contain" />
            Elisabeth Grimm
          </Link>

          {/* Ordinateur */}
          <nav className="hidden items-center gap-7 text-sm font-medium lg:flex">
            <Link href="/">{t("home")}</Link>
            <Link href="/#histoire">{t("story")}</Link>

            <div
              className="relative"
              onMouseEnter={() => setSub(true)}
              onMouseLeave={() => setSub(false)}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setSub(false);
              }}
            >
              <button
                onClick={() => setSub(true)}
                aria-haspopup="true"
                aria-expanded={sub}
                className="py-2 font-medium"
              >
                {t("initiative")} ▾
              </button>

              <div
                className={`absolute left-1/2 top-full -translate-x-1/2 pt-4 transition duration-150 ${
                  sub ? "visible opacity-100" : "invisible opacity-0"
                }`}
              >
                <div className="flex w-56 flex-col rounded-xl border border-anthracite/10 bg-white p-2 shadow-xl">
                  <Link onClick={() => setSub(false)} className="rounded-lg px-3 py-2 hover:bg-ivoire" href="/initiative">{t("presentation")}</Link>
                  <Link onClick={() => setSub(false)} className="rounded-lg px-3 py-2 hover:bg-ivoire" href="/initiative/fonctionnement">{t("how")}</Link>
                  <Link onClick={() => setSub(false)} className="rounded-lg px-3 py-2 hover:bg-ivoire" href="/initiative/formulaire">{t("form")}</Link>
                </div>
              </div>
            </div>

           <Link href="/#faq">{t("faq")}</Link>
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <CountrySelector />
            <Link href="/initiative/formulaire" className="glass-btn">
              {t("submit")}
            </Link>
          </div>

          {/* Tablette et téléphone */}
          <button
            onClick={() => setMenu(true)}
            aria-label="Menu"
            className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 lg:hidden"
          >
            <span className="h-0.5 w-6 bg-anthracite" />
            <span className="h-0.5 w-6 bg-anthracite" />
            <span className="h-0.5 w-6 bg-anthracite" />
          </button>
        </div>
      </header>

      {/* Menu plein écran : en dehors du header */}
      {menu && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-vert p-6 text-white lg:hidden">
          <div className="mb-6 flex items-center justify-between">
            <span className="flex items-center gap-3 font-serif text-xl">
              <Image src={logo} alt="" className="h-9 w-9 rounded-full bg-white object-contain p-1" />
              Elisabeth Grimm
            </span>
            <button
              onClick={() => setMenu(false)}
              aria-label="Close"
              className="h-11 w-11 text-3xl"
            >
              ×
            </button>
          </div>

          <nav className="flex flex-col font-serif text-2xl" onClick={() => setMenu(false)}>
            <Link className="border-b border-white/20 py-3" href="/">{t("home")}</Link>
            <Link className="border-b border-white/20 py-3" href="/#histoire">{t("story")}</Link>
            <Link className="border-b border-white/20 py-3" href="/initiative">{t("initiative")}</Link>
            <Link className="py-2.5 pl-4 font-sans text-base opacity-80" href="/initiative">{t("presentation")}</Link>
            <Link className="py-2.5 pl-4 font-sans text-base opacity-80" href="/initiative/fonctionnement">{t("how")}</Link>
            <Link className="border-b border-white/20 py-2.5 pl-4 font-sans text-base opacity-80" href="/initiative/formulaire">{t("form")}</Link>
            <Link className="border-b border-white/20 py-3" href="/faq">{t("faq")}</Link>
          </nav>

          <div className="my-6">
            <CountrySelector />
          </div>

          <Link
            href="/initiative/formulaire"
            onClick={() => setMenu(false)}
            className="glass-btn glass-btn--gold w-full"
          >
            {t("submit")}
          </Link>
        </div>
      )}
    </>
  );
}