"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { routing } from "@/i18n/routing";
import { whatsappLink } from "@/data/site";

const label = "block text-sm font-semibold text-anthracite";
const field =
  "mt-1 w-full rounded-xl border border-anthracite/20 bg-white px-4 py-3 text-base outline-none focus:border-vert focus:ring-2 focus:ring-or/50";

export default function ApplicationForm() {
  const t = useTranslations("Form");
  const c = useTranslations("Countries");
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();

    const message = [
      t("wa.intro"),
      "",
      `${t("type")} : ${get("type")}`,
      `${t("name")} : ${get("name")}`,
      `${t("country")} : ${get("country")}`,
      `${t("contact")} : ${get("contact")}`,
      `${t("project")} : ${get("project")}`,
    ].join("\n");

    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div>
        <label className={label} htmlFor="type">{t("type")}</label>
        <select id="type" name="type" required className={field} defaultValue={t("typePerson")}>
          <option>{t("typePerson")}</option>
          <option>{t("typeOrg")}</option>
        </select>
      </div>

      <div>
        <label className={label} htmlFor="name">{t("name")}</label>
        <input id="name" name="name" required className={field} />
      </div>

      <div>
        <label className={label} htmlFor="country">{t("country")}</label>
        <select id="country" name="country" required className={field} defaultValue="">
          <option value="" disabled>—</option>
          {routing.locales.map((l) => (
            <option key={l} value={c(l)}>{c(l)}</option>
          ))}
        </select>
      </div>

      <div>
        <label className={label} htmlFor="contact">{t("contact")}</label>
        <input id="contact" name="contact" required className={field} />
      </div>

      <div>
        <label className={label} htmlFor="project">{t("project")}</label>
        <textarea id="project" name="project" required rows={6} maxLength={1200} className={field} />
      </div>

      <label className="flex items-start gap-3 text-sm text-anthracite/80">
        <input type="checkbox" required className="mt-1 h-4 w-4 accent-[#1E4A38]" />
        <span>{t("consent")}</span>
      </label>

      <button type="submit" className="glass-btn glass-btn--gold w-full">
        {t("submit")}
      </button>

      {sent && (
        <p className="rounded-xl bg-vert/10 p-4 text-sm text-vert">{t("sent")}</p>
      )}

      <p className="text-xs leading-relaxed text-anthracite/60">{t("privacy")}</p>
    </form>
  );
}