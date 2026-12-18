"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

// Code de langue -> code du drapeau (la Suède : langue "sv", drapeau "se")
const FLAG: Record<string, string> = {
  fr: "fr", de: "de", it: "it", fi: "fi", hr: "hr",
  es: "es", sv: "se", pt: "pt", nl: "nl", pl: "pl",
};

export default function CountrySelector() {
  const locale = useLocale();
  const t = useTranslations("Countries");
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  function choose(l: string) {
    router.replace(pathname, { locale: l });
    setOpen(false);
  }

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
       className="glass-btn glass-btn--light !border-anthracite/15 !py-2"
      >
        <span className={`fi fi-${FLAG[locale]}`} />
        {t(locale)} ▾
      </button>

      {open && (
        <ul className="absolute right-0 z-50 mt-2 max-h-80 w-56 overflow-auto rounded-xl border border-anthracite/10 bg-white p-2 text-anthracite shadow-lg">
          {routing.locales.map((l) => (
            <li key={l}>
              <button
                onClick={() => choose(l)}
                className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm hover:bg-ivoire"
              >
                <span className={`fi fi-${FLAG[l]}`} />
                {t(l)}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}