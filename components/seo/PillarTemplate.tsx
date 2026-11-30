// components/seo/PillarTemplate.tsx
// Server component. Renders any pillar page from `lib/seo/pillars.ts`
// — long-form copy, in-page TOC, HowTo-aware steps, FAQ accordion,
// related-link cluster and the full schema stack (Article + FAQPage
// + HowTo when steps exist + BreadcrumbList).

import Link from "next/link";
import { LOCALES, LOCALE_META, type Locale } from "../../lib/locales";
import { localeUrl, SITE_URL } from "../../lib/url";
import { SITE } from "../shared/site";
import { generateWhatsAppLink } from "../shared/utils";
import { LongformShell } from "../client/LongformShell";
import type { Pillar } from "../../lib/seo/pillars";
import { InlinePricingBlock } from "./InlinePricingBlock";
import { TrustReversalBlock } from "./TrustReversalBlock";
import { InternalLinkHub } from "./InternalLinkHub";
import { DirectAnswerBlock } from "./DirectAnswerBlock";
import { JsonLd } from "../../lib/seo/jsonld";
import { ORG_ID, WEBSITE_ID } from "../../lib/seo/entity";

export function PillarTemplate({
  pillar,
  locale,
  path = `/${pillar.slug}`,
}: {
  pillar: Pillar;
  locale: Locale;
  path?: string;
}) {
  const canonical = localeUrl(locale, path);
  const primaryHref = generateWhatsAppLink(
    pillar.cta.primary.message,
    "",
    pillar.cta.primary.ref
  );

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: pillar.h1,
    description: pillar.metaDescription,
    image: `${SITE_URL}/og-image.jpg`,
    datePublished: pillar.datePublished,
    dateModified: pillar.dateModified,
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    mainEntityOfPage: canonical,
    inLanguage: LOCALE_META[locale].hreflang,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@type": "Thing", name: pillar.h1 },
  };

  // WebPage + Speakable. Marks the direct-answer block + lead so AI
  // Overviews / voice surfaces have a high-confidence quotable span.
  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${canonical}#webpage`,
    url: canonical,
    name: pillar.metaTitle,
    description: pillar.metaDescription,
    inLanguage: LOCALE_META[locale].hreflang,
    isPartOf: { "@id": WEBSITE_ID },
    primaryImageOfPage: `${SITE_URL}/og-image.jpg`,
    datePublished: pillar.datePublished,
    dateModified: pillar.dateModified,
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", ".longformLead", ".direct-answer"],
    },
    breadcrumb: {
      "@id": `${canonical}#breadcrumb`,
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: pillar.faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${canonical}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: localeUrl(locale, "/") },
      {
        "@type": "ListItem",
        position: 2,
        name: pillar.h1,
        item: canonical,
      },
    ],
  };

  // Emit a HowTo schema if any section has steps[].
  const howToSection = pillar.sections.find((s) => s.steps && s.steps.length);
  const howToSchema = howToSection
    ? {
        "@context": "https://schema.org",
        "@type": "HowTo",
        name: howToSection.h2,
        description: howToSection.paragraphs?.[0] ?? pillar.metaDescription,
        totalTime: "PT10M",
        supply: [
          { "@type": "HowToSupply", name: "Internet connection (min 25 Mbps for 4K)" },
          { "@type": "HowToSupply", name: "Mzansi Stream M3U link + Xtream Codes credentials" },
        ],
        tool: [
          { "@type": "HowToTool", name: "Smart TV, Firestick, Android TV box or any standard M3U player" },
        ],
        step: howToSection.steps!.map((s, i) => ({
          "@type": "HowToStep",
          position: i + 1,
          name: s.title,
          text: s.text,
        })),
      }
    : null;

  return (
    <>
      <JsonLd data={articleSchema} />
      <JsonLd data={webPageSchema} />
      <JsonLd data={faqSchema} />
      <JsonLd data={breadcrumbSchema} />
      {howToSchema ? <JsonLd data={howToSchema} /> : null}

      <LongformShell locale={locale}>
        <article className="section">
          <header className="longformHeader">
            <p className="longformEyebrow">{pillar.eyebrow}</p>
            <h1>{pillar.h1}</h1>
            <p className="longformLead">{pillar.lead}</p>
            {pillar.trustLine ? (
              <p className="trustStrip" style={{ marginTop: 16 }}>
                {pillar.trustLine}
              </p>
            ) : null}
            <div className="ctaRow">
              <a
                href={primaryHref}
                className="btnPrimary"
                target="_blank"
                rel="noreferrer"
                data-track-ref={pillar.cta.primary.ref}
                data-track-placement={`Pillar-${pillar.slug}-Hero`}
              >
                {pillar.cta.primary.label}
              </a>
              {pillar.cta.secondary ? (
                <a
                  href={pillar.cta.secondary.href}
                  className="btnSecondary"
                  data-track-ref={`Pillar-${pillar.slug}-Hero-Secondary`}
                  data-track-placement={`Pillar-${pillar.slug}-Hero`}
                >
                  {pillar.cta.secondary.label}
                </a>
              ) : null}
            </div>
          </header>

          <DirectAnswerBlock
            question={pillar.h1}
            answer={pillar.lead}
            keyFacts={
              pillar.trustLine
                ? [pillar.trustLine, "One month USD 15 or twelve months USD 65 upfront. Free 24-hour trial without a card."]
                : undefined
            }
          />

          <nav aria-label="On this page" className="longformSection">
            <h2 className="sr-only">On this page</h2>
            <ul className="longformList">
              {pillar.sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`}>{s.h2}</a>
                </li>
              ))}
              <li>
                <a href="#faq">FAQ</a>
              </li>
            </ul>
          </nav>

          {pillar.sections.map((s) => (
            <section key={s.id} id={s.id} className="longformSection">
              <h2>{s.h2}</h2>
              {s.paragraphs?.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              {s.table && (
                <div className="tableWrap">
                  <table className="compareTable">
                    <caption>{s.table.caption}</caption>
                    <thead>
                      <tr>
                        {s.table.columns.map((column) => <th key={column} scope="col">{column}</th>)}
                      </tr>
                    </thead>
                    <tbody>
                      {s.table.rows.map(([heading, ...cells]) => (
                        <tr key={heading}>
                          <th scope="row">{heading}</th>
                          {cells.map((cell, index) => <td key={index}>{cell}</td>)}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {s.bullets ? (
                <ul className="longformList">
                  {s.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              ) : null}
              {s.steps ? (
                <ol className="longformList">
                  {s.steps.map((st) => (
                    <li key={st.title}>
                      <strong>{st.title}.</strong> {st.text}
                    </li>
                  ))}
                </ol>
              ) : null}
              {s.sources && (
                <ul className="longformList" aria-label="Sources">
                  {s.sources.map((source) => (
                    <li key={source.href}><a href={source.href}>{source.label}</a></li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <section className="longformSection" id="faq">
            <h2>Frequently asked questions</h2>
            {pillar.faq.map((f) => (
              <details key={f.q} className="faqItem">
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </section>

          <TrustReversalBlock locale={locale} />

          <InlinePricingBlock
            locale={locale}
            refTag={`Pillar-${pillar.slug}`}
            heading="Mzansi Stream prepaid prices"
            sub="Pick a plan, message us on WhatsApp, and we activate it there. 24-hour free trial available before you pay."
          />

          <section className="longformSection" id="next-step">
            <h2>Ready to start? Free 24h trial — no card</h2>
            <p>
              Message {SITE.brand} on WhatsApp and we activate your free
              24-hour trial. Test the channels you need in 4K UHD where the
              source supports it, EPG, support in English — no credit card required.
            </p>
            <div className="ctaRow">
              <a
                href={primaryHref}
                className="btnPrimary"
                target="_blank"
                rel="noreferrer"
                data-track-ref={pillar.cta.primary.ref}
                data-track-placement={`Pillar-${pillar.slug}-Footer-CTA`}
              >
                {pillar.cta.primary.label}
              </a>
            </div>
          </section>

          <section className="longformSection">
            <h2>Related guides</h2>
            <ul className="longformList">
              {pillar.related.map((r) => (
                <li key={r.href}>
                  <Link href={r.href.startsWith("https://") || LOCALES.some((code) => r.href.startsWith(`/${code}/`)) ? r.href : `/${locale}${r.href}`}>{r.label}</Link>
                </li>
              ))}
            </ul>
          </section>

          <InternalLinkHub
            locale={locale}
            exclude={[path]}
          />
        </article>
      </LongformShell>
    </>
  );
}
