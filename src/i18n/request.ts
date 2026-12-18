import { getRequestConfig } from "next-intl/server";
import { hasLocale } from "next-intl";
import { routing } from "./routing";
import fr from "../../messages/fr.json";

type Dict = { [key: string]: unknown };

// Fusionne une langue avec le français : ce qui manque s'affiche en français
function merge(base: Dict, over: Dict): Dict {
  const out: Dict = { ...base };
  for (const k of Object.keys(over)) {
    const b = base[k];
    const o = over[k];
    const bothObjects =
      b && o && typeof b === "object" && typeof o === "object" &&
      !Array.isArray(b) && !Array.isArray(o);
    out[k] = bothObjects ? merge(b as Dict, o as Dict) : o;
  }
  return out;
}

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale;

  const messages = (await import(`../../messages/${locale}.json`)).default;

  return {
    locale,
    messages: merge(fr as Dict, messages as Dict),
  };
});