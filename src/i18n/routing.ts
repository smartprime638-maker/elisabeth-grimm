import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["fr", "de", "it", "fi", "hr", "es", "sv", "pt", "nl", "pl"],
  defaultLocale: "fr",
});