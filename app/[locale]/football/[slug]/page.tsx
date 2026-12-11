import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { LOCALES } from "../../../../lib/locales";
import { FOOTBALL_CATEGORIES, FOOTBALL_GUIDES, FOOTBALL_REVIEWED, footballAlternates, footballContact, footballGuide, footballPath, footballUrl, relatedFootballGuides } from "../../../../lib/seo/football-guides";
import { LongformShell } from "../../../../components/client/LongformShell";
import { KickoffPlanner } from "../../../../components/football/KickoffPlanner";
import { JsonLd } from "../../../../lib/seo/jsonld";
import styles from "../../../../components/football/football.module.css";

type Props = { params: Promise<{ locale: string; slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  // The parent locale layout already supplies every locale.
  return FOOTBALL_GUIDES.map((guide) => ({ slug: guide.slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = footballGuide(slug);
  if (!guide) return { robots: { index: false, follow: false } };
  return {
    title: { absolute: guide.title + " | Mzansi Stream" },
    description: guide.description,
    alternates: footballAlternates(guide.slug),
    robots: { index: true, follow: true },
    openGraph: {
      type: "article", url: footballUrl(guide.slug), title: guide.title,
      description: guide.description, publishedTime: FOOTBALL_REVIEWED,
      modifiedTime: FOOTBALL_REVIEWED, locale: "en_ZA",
    },
    twitter: { card: "summary_large_image", title: guide.title, description: guide.description },
  };
}

export default async function FootballArticle({ params }: Props) {
  const { locale, slug } = await params;
  if (!(LOCALES as readonly string[]).includes(locale)) notFound();
  const guide = footballGuide(slug);
  if (!guide) notFound();
  if (locale !== "en-za") permanentRedirect(footballUrl(guide.slug));
  const category = FOOTBALL_CATEGORIES.find((item) => item.id === guide.category)!;
  const contact = footballContact(guide);
  const related = relatedFootballGuides(guide);
  return (
    <LongformShell locale="en-za" editorial waOverride={contact}>
      <article className={"section " + styles.article} lang="en">
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link href="/en-za">Home</Link><span aria-hidden="true">/</span>
          <Link href={footballPath()}>Football</Link><span aria-hidden="true">/</span>
          <span>{category.label}</span>
        </nav>
        <header>
          <p className={styles.eyebrow}>{category.label}{guide.country ? " · " + guide.country : ""}</p>
          <h1>{guide.title}</h1>
          <p className={styles.meta}>By Mzansi Stream · Sources reviewed <time dateTime={FOOTBALL_REVIEWED}>11 December 2026</time></p>
          <div className={styles.answer}><strong>Quick answer</strong><p>{guide.answer}</p></div>
        </header>
        <nav className={styles.toc} aria-label="On this page">
          <strong>On this page</strong>
          <ul>{guide.sections.map((section, index) => <li key={section.heading}><a href={"#section-" + (index + 1)}>{section.heading}</a></li>)}
            <li><a href="#before-you-watch">Before you watch</a></li>
            <li><a href="#official-sources">Official sources</a></li>
          </ul>
        </nav>
        {guide.sections.map((section, index) => (
          <section key={section.heading} id={"section-" + (index + 1)} className={styles.bodySection}>
            <h2>{section.heading}</h2>
            {section.paragraphs.map((paragraph, p) => <p key={p}>{paragraph}</p>)}
            {section.table && <div className={styles.tableWrap} role="region" aria-label={section.heading + " comparison"} tabIndex={0}>
              <table>
                <thead><tr>{section.table.headers.map((header) => <th key={header} scope="col">{header}</th>)}</tr></thead>
                <tbody>{section.table.rows.map((row, r) => <tr key={r}>{row.map((cell, c) => <td key={c}>{cell}</td>)}</tr>)}</tbody>
              </table>
            </div>}
            {section.steps && <ol>{section.steps.map((step) => <li key={step}>{step}</li>)}</ol>}
          </section>
        ))}
        <section id="before-you-watch" className={styles.checklist}>
          <h2>Before you watch</h2>
          <ul>{guide.checklist.map((item) => <li key={item}>{item}</li>)}</ul>
        </section>
        {guide.category === "diaspora" && <KickoffPlanner initialZone={guide.timezone} />}
        <section id="official-sources" className={styles.sources}>
          <h2>Official sources</h2>
          <p>Use the current source for the fixture, subscription and country where you will watch. Rights, schedules, device support and replay windows can change.</p>
          <ul>{guide.sources.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer">{source.label}</a></li>)}</ul>
          <p className={styles.small}>Independent guide by Mzansi Stream. Mentioning DStv, SuperSport or another broadcaster does not establish an affiliation or a right to distribute their channels.</p>
        </section>
        <section className={styles.support}>
          <h2>Ask a specific viewing question</h2>
          <p>Include your viewing country, device model, competition and match date. Never send a password, payment-card details or a one-time sign-in code.</p>
          <a className={styles.contact} href={contact.href} target="_blank" rel="noopener noreferrer" data-track-ref={"Football-" + guide.slug} data-track-placement="Football-Support">Ask Mzansi Stream on WhatsApp</a>
          <p className={styles.small}>DStv account and billing issues must be handled through DStv’s own support.</p>
        </section>
        <section aria-labelledby="related-guides">
          <h2 id="related-guides">Related football guides</h2>
          <ul>{related.map((item) => <li key={item.slug}><Link href={footballPath(item.slug)}>{item.title}</Link></li>)}</ul>
          <p><Link href={footballPath()}>Browse all {FOOTBALL_GUIDES.length} football guides</Link></p>
        </section>
      </article>
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Article",
        "@id": footballUrl(guide.slug) + "#article", headline: guide.title,
        description: guide.description, url: footballUrl(guide.slug),
        mainEntityOfPage: footballUrl(guide.slug), inLanguage: "en",
        datePublished: FOOTBALL_REVIEWED, dateModified: FOOTBALL_REVIEWED,
        author: { "@type": "Organization", name: "Mzansi Stream", url: "https://iptvmzansi.com/en-za" },
        publisher: { "@type": "Organization", name: "Mzansi Stream", url: "https://iptvmzansi.com/en-za" },
        articleSection: category.label,
        citation: guide.sources.map((source) => source.url),
      }} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://iptvmzansi.com/en-za" },
        { "@type": "ListItem", position: 2, name: "Football guides", item: footballUrl() },
        { "@type": "ListItem", position: 3, name: guide.title, item: footballUrl(guide.slug) },
      ] }} />
    </LongformShell>
  );
}
