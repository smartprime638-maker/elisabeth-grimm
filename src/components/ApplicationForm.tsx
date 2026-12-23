"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { routing } from "@/i18n/routing";
import { CONTACT_EMAIL, mailtoLink, gmailLink } from "@/data/site";

const label = "block text-sm font-semibold text-anthracite";
const field =
  "mt-1 w-full rounded-xl border border-anthracite/20 bg-white px-4 py-3 text-base outline-none focus:border-vert focus:ring-2 focus:ring-or/50";

export default function ApplicationForm() {
  const t = useTranslations("Form");
  const c = useTranslations("Countries");
  const [mail, setMail] = useState<{ subject: string; body: string } | null>(null);
  const [copied, setCopied] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();

    const body = [
      t("mail.intro"),
      "",
      `${t("type")} : ${get("type")}`,
      `${t("name")} : ${get("name")}`,
      `${t("country")} : ${get("country")}`,
      `${t("contact")} : ${get("contact")}`,
      `${t("project")} : ${get("project")}`,
    ].join("\n");
    const subject = t("mail.subject");

    setMail({ subject, body });
    window.location.href = mailtoLink(subject, body);
  }

  async function copy() {
    if (!mail) return;
    try {
      await navigator.clipboard.writeText(`${CONTACT_EMAIL}\n${mail.subject}\n\n${mail.body}`);
      setCopied(true);
    } catch {
      setCopied(false);
    }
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
        <textarea id="project" name="project" required rows={6} maxLength={1000} className={field} />
      </div>

      <label className="flex items-start gap-3 text-sm text-anthracite/80">
        <input type="checkbox" required className="mt-1 h-4 w-4 accent-[#1E4A38]" />
        <span>{t("consent")}</span>
      </label>

      <button type="submit" className="glass-btn glass-btn--gold w-full">
        {t("submit")}
      </button>

      {mail && (
        <div className="space-y-3 rounded-xl bg-vert/10 p-4 text-sm text-vert">
          <p>{t("sent")}</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2 font-semibold">
            <a className="underline" href={mailtoLink(mail.subject, mail.body)}>{t("openMail")}</a>
            <a
              className="underline"
              href={gmailLink(mail.subject, mail.body)}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t("openGmail")}
            </a>
            <button type="button" className="underline" onClick={copy}>
              {copied ? t("copied") : t("copy")}
            </button>
          </div>
          <p className="break-all text-anthracite/70">
            {t("to")} : {CONTACT_EMAIL}
          </p>
        </div>
      )}

      <p className="text-xs leading-relaxed text-anthracite/60">{t("privacy")}</p>
    </form>
  );
}