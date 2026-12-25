"use client";

import { useEffect, useState } from "react";
import { useLocale } from "next-intl";
import { useRouter } from "@/i18n/navigation";

// N'affiche la confirmation que si une demande a été envoyée pour CE pays
export default function SentGuard({ children }: { children: React.ReactNode }) {
  const locale = useLocale();
  const router = useRouter();
  const [ok, setOk] = useState(false);

  useEffect(() => {
    let sent = false;
    try {
      sent = sessionStorage.getItem("sentLocale") === locale;
    } catch {}

    if (sent) {
      setOk(true);
    } else {
      setOk(false);
      router.replace("/initiative/formulaire");
    }
  }, [locale, router]);

  return ok ? <>{children}</> : null;
}