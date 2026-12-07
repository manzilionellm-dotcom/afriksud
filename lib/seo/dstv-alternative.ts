import { DEFAULT_LOCALE, LOCALE_META, type Locale } from "../locales";
import { localeUrl } from "../url";

// All English paths serve the same comparison of South African packages.
export function dstvComparisonLocale(locale: Locale): Locale {
  return locale.startsWith("en-") ? DEFAULT_LOCALE : locale;
}

const comparisonUrl = localeUrl(DEFAULT_LOCALE, "/dstv-alternative");
export const dstvComparisonLanguages = {
  [LOCALE_META[DEFAULT_LOCALE].hreflang]: comparisonUrl,
  "x-default": comparisonUrl,
};
