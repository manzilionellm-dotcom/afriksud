"use client";
// components/client/StickyBottomCta.tsx
// Shows up after the visitor scrolls past the hero. Mobile-first.

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { dict } from "../shared/dict";
import { SITE } from "../shared/site";
import { waMeLink } from "../shared/utils";
import { enquiryText } from "../shared/wa-neutral";
import { useLang } from "./LanguageProvider";
import { isOceaniaMarket } from "../../lib/oceania-offer";
import type { Locale } from "../../lib/locales";

const TRIAL_LABEL: Record<Locale, string> = {
  "en-za": "Start 24h free trial",
  "en-gb": "Start 24h free trial",
  "en-au": "Start 24h free trial",
  "en-us": "Start 24h free trial",
  "en-ae": "Start 24h free trial",
  "en-nz": "Start 24h free trial",
  "en-zw": "Start 24h free trial",
  af: "Begin 24-uur gratis toets",
  zu: "Qala kwamahhala 24h",
  xh: "Qala simahla iiyure ezi-24",
  "pt-mz": "Testar 24h grátis",
  fr: "Essai gratuit 24h",
};

export function StickyBottomCta({ quoteHref }: { quoteHref?: string } = {}) {
  const { lang } = useLang();
  const pathname = usePathname() || `/${lang}`;
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  const copy = dict[lang];
  const contactHref = quoteHref ?? waMeLink(enquiryText(lang, copy.trial.cta, SITE.domain + pathname));
  const pricingHref = quoteHref ? "#pricing" : `/${lang}#${isOceaniaMarket(lang) ? "plans" : "offers"}`;

  return (
    <div className="stickyBottomCta" role="region" aria-label="Quick actions">
      <a
        href={contactHref}
        className="stickyBottomCtaPrimary"
        data-track-ref={quoteHref ? "Sticky-Bottom-Quote" : "Sticky-Bottom-Trial"}
        data-track-placement="Sticky-Bottom-CTA"
      >
        {quoteHref ? "WhatsApp" : TRIAL_LABEL[lang] ?? TRIAL_LABEL["en-za"]}
      </a>
      <a
        href={pricingHref}
        className="stickyBottomCtaSecondary"
        data-track-ref="Sticky-Bottom-Pricing"
        data-track-placement="Sticky-Bottom-CTA"
      >
        {copy.hero.ctaPrices}
      </a>
    </div>
  );
}
