// components/shared/wa-neutral.ts
// Neutral WhatsApp prefill per language, shared by the floating button
// (components/seo/WhatsAppFabLink.tsx) and the footer LiveStatus link.
// Wording is the owner-approved copy already shipped on the FAB — no new
// translations. The number is fixed — do not read it from env.

import type { Locale } from "../../lib/locales";
import { waMeLink } from "./utils";

export const WA_NUMBER = "447307410512";

export type FabLang = "en" | "af" | "zu" | "xh" | "pt" | "fr";

/** Neutral prefill. No trial, price, channel, legality, or uptime claim. */
export const WA_NEUTRAL_MESSAGE: Record<FabLang, string> = {
  en: "Hello, I have a question about your service.",
  af: "Hallo, ek het 'n vraag.",
  zu: "Sawubona, nginombuzo.",
  xh: "Molo, ndinombuzo.",
  pt: "Olá, tenho uma pergunta.",
  fr: "Bonjour, j'ai une question.",
};

export const WA_ARIA_LABEL: Record<FabLang, string> = {
  en: "Chat on WhatsApp",
  af: "Gesels op WhatsApp",
  zu: "Xoxa ku-WhatsApp",
  xh: "Thetha ku-WhatsApp",
  pt: "Falar no WhatsApp",
  fr: "Discuter sur WhatsApp",
};

export function fabLang(locale: Locale): FabLang {
  if (locale === "af" || locale === "zu" || locale === "xh" || locale === "fr") {
    return locale;
  }
  if (locale === "pt-mz") return "pt";
  return "en";
}

const enquiryLabels: Record<FabLang, readonly [string, string, string]> = {
  en: ["Viewing country", "Device model", "My question"],
  af: ["Land waar ek kyk", "Toestelmodel", "My vraag"],
  fr: ["Pays où je regarde", "Modèle de mon appareil", "Ma question"],
  pt: ["País onde vejo televisão", "Modelo do aparelho", "A minha pergunta"],
  zu: ["Izwe engikulo", "Imodeli yedivayisi yami", "Umbuzo wami"],
  xh: ["Ilizwe endikulo", "Imodeli yesixhobo sam", "Umbuzo wam"],
};

export function enquiryText(locale: Locale, message: string, source: string): string {
  const fields = enquiryLabels[fabLang(locale)].map(label => label + ": ___");
  return [message, ...fields, source].join("\n");
}

/**
 * wa.me href with the neutral message, optionally suffixed with a
 * language-neutral context tag (brand + page URL) so the operator sees
 * which page the visitor came from. Context is data, not copy.
 */
export function waNeutralHref(locale: Locale, context?: string): string {
  if (locale === "en-au" || locale === "en-nz") {
    const country = locale === "en-au" ? "Australia" : "New Zealand";
    const enquiry = `I’m in ${country} and would like to check a programme before paying. My device: __. Programme: __.`;
    return waMeLink(context ? `${enquiry} [${context}]` : enquiry);
  }
  const base = WA_NEUTRAL_MESSAGE[fabLang(locale)];
  const text = context ? enquiryText(locale, base, context) : base;
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
}
