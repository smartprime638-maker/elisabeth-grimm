
"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { CONTACT_EMAIL, WEB3FORMS_KEY, mailtoLink } from "@/data/site";

const label = "block text-sm font-semibold text-anthracite";

const field =
  "mt-1 w-full rounded-xl border border-anthracite/20 bg-white px-4 py-3 text-base outline-none focus:border-vert focus:ring-2 focus:ring-or/50";

export default function ApplicationForm() {
  const t = useTranslations("Form");
  const c = useTranslations("Countries");
  const locale = useLocale();
  const router = useRouter();

  const [sending, setSending] = useState(false);
  const [fallback, setFallback] = useState<{
    subject: string;
    body: string;
  } | null>(null);

  // Réinitialise les états lorsque la langue change
  useEffect(() => {
    setSending(false);
    setFallback(null);
  }, [locale]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const contact = get("contact");

    // Le destinataire reçoit toujours les libellés en français
    const fields = {
      Type: get("type"),
      Nom: get("name"),
      Pays: get("country"),
      Contact: contact,
      Projet: get("project"),
      "Langue du visiteur": locale,
    };

    setSending(true);
    setFallback(null);

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: "Nouvelle demande – initiative d’Elisabeth Grimm",
          from_name: "Site Elisabeth Grimm",
          botcheck: Boolean(f.get("botcheck")),
          ...(contact.includes("@") ? { email: contact } : {}),
          ...fields,
        }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        router.push("/initiative/formulaire/merci");
        return;
      }

      throw new Error("send failed");
    } catch {
      const body = Object.entries(fields)
        .map(([k, v]) => `${k} : ${v}`)
        .join("\n");

      setFallback({
        subject: t("mail.subject"),
        body,
      });

      setSending(false);
    }
  }

  return (
    <form
      key={locale}
      onSubmit={onSubmit}
      className="space-y-5"
    >
      <div>
        <label className={label} htmlFor="type">
          {t("type")}
        </label>

        <select
          id="type"
          name="type"
          required
          className={field}
          defaultValue={t("typePerson")}
        >
          <option value={t("typePerson")}>
            {t("typePerson")}
          </option>

          <option value={t("typeOrg")}>
            {t("typeOrg")}
          </option>
        </select>
      </div>

      <div>
        <label className={label} htmlFor="name">
          {t("name")}
        </label>

        <input
          id="name"
          name="name"
          required
          className={field}
        />
      </div>

      <div>
        <label className={label} htmlFor="country">
          {t("country")}
        </label>

        <select
          id="country"
          name="country"
          required
          className={field}
          defaultValue=""
        >
          <option value="" disabled>
            —
          </option>

          {routing.locales.map((l) => (
            <option key={l} value={c(l)}>
              {c(l)}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className={label} htmlFor="contact">
          {t("contact")}
        </label>

        <input
          id="contact"
          name="contact"
          required
          className={field}
        />
      </div>

      <div>
        <label className={label} htmlFor="project">
          {t("project")}
        </label>

        <textarea
          id="project"
          name="project"
          required
          rows={6}
          maxLength={1500}
          className={field}
        />
      </div>

      {/* Piège anti-spam : invisible pour les humains */}
      <input
        type="checkbox"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        style={{ display: "none" }}
      />

      <label className="flex items-start gap-3 text-sm text-anthracite/80">
        <input
          type="checkbox"
          required
          className="mt-1 h-4 w-4 accent-[#1E4A38]"
        />

        <span>{t("consent")}</span>
      </label>

      <button
        type="submit"
        disabled={sending}
        className="glass-btn glass-btn--gold w-full disabled:opacity-60"
      >
        {sending ? t("sending") : t("submit")}
      </button>

      {fallback && (
        <div className="space-y-2 rounded-xl bg-red-50 p-4 text-sm text-red-900">
          <p>{t("error")}</p>

          <a
            className="font-semibold underline"
            href={mailtoLink(fallback.subject, fallback.body)}
          >
            {t("errorMail")} {CONTACT_EMAIL}
          </a>
        </div>
      )}

      <p className="text-xs leading-relaxed text-anthracite/60">
        {t("privacy")}
      </p>
    </form>
  );
}
