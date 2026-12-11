import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { LOCALES } from "../../../lib/locales";
import { FOOTBALL_CATEGORIES, FOOTBALL_GUIDES, FOOTBALL_REVIEWED, footballAlternates, footballContact, footballUrl } from "../../../lib/seo/football-guides";
import { LongformShell } from "../../../components/client/LongformShell";
import { FootballGuideFinder } from "../../../components/football/FootballGuideFinder";
import { KickoffPlanner } from "../../../components/football/KickoffPlanner";
import { JsonLd } from "../../../lib/seo/jsonld";
import styles from "../../../components/football/football.module.css";

type Props = { params: Promise<{ locale: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return LOCALES.map((locale) => ({ locale })); }
export function generateMetadata(): Metadata {
  return {
    title: { absolute: "Football Abroad, DStv & Match Guides | Mzansi Stream" },
    description: "Football guides for South Africans abroad: find official broadcasters by country, understand DStv, fix playback and convert kickoff times.",
    alternates: footballAlternates(),
    robots: { index: true, follow: true },
    openGraph: { type: "website", url: footballUrl(), title: "Football guides for South Africans at home and abroad", description: "Official sources, country guides, DStv help and a local kickoff planner." },
    twitter: { card: "summary_large_image", title: "Football guides for South Africans at home and abroad", description: "Official broadcaster sources by country, DStv help, competitions and local kickoff times." },
  };
}

export default async function FootballHub({ params }: Props) {
  const { locale } = await params;
  if (!(LOCALES as readonly string[]).includes(locale)) notFound();
  if (locale !== "en-za") permanentRedirect(footballUrl());
  const contact = footballContact();
  return (
    <LongformShell locale="en-za" editorial waOverride={contact}>
      <article className={"section " + styles.article} lang="en">
        <nav className={styles.breadcrumb} aria-label="Breadcrumb"><Link href="/en-za">Home</Link><span aria-hidden="true">/</span><span>Football guides</span></nav>
        <header>
          <p className={styles.eyebrow}>South African football community</p>
          <h1>Follow the football from wherever you live</h1>
          <p>Start with your viewing country and the competition. These guides help South African supporters find the official broadcaster, check a package, solve a playback problem and plan the local kickoff.</p>
          <p className={styles.meta}>{FOOTBALL_GUIDES.length} guides · Sources reviewed <time dateTime={FOOTBALL_REVIEWED}>11 December 2026</time> · Written in English</p>
        </header>
        <div className={styles.answer}>
          <strong>Before choosing a service</strong>
          <p>A Premier League subscription does not automatically include the Champions League or South African domestic football. Check the exact fixture, country, package and supported device in the official broadcaster’s current schedule.</p>
          <p>Mzansi Stream publishes these independent guides. DStv and SuperSport are third-party brands; a mention here does not establish a partnership or the availability of their channels through Mzansi Stream.</p>
        </div>
        <nav className={styles.introLinks} aria-label="Football topics">
          <a href="#find-a-guide">Find a guide</a>
          <a href="#kickoff-planner">Kickoff calculator</a>
        </nav>
        <FootballGuideFinder
          guides={FOOTBALL_GUIDES.map(({ slug, category, title, description, country }) => ({ slug, category, title, description, country }))}
          categories={FOOTBALL_CATEGORIES}
        />
        <KickoffPlanner />
        <section className={styles.support}>
          <h2>Need help with your setup?</h2>
          <p>Tell us the country where you will watch, your device model and the match you are trying to find. For billing or access to a DStv account, use DStv’s official support.</p>
          <a className={styles.contact} href={contact.href} target="_blank" rel="noopener noreferrer" data-track-ref="Football-Hub" data-track-placement="Football-Support">Ask Mzansi Stream on WhatsApp</a>
        </section>
      </article>
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "CollectionPage",
        name: "Football guides for South Africans", url: footballUrl(), inLanguage: "en",
        dateModified: FOOTBALL_REVIEWED,
        mainEntity: {
          "@type": "ItemList", numberOfItems: FOOTBALL_GUIDES.length,
          itemListElement: FOOTBALL_GUIDES.map((guide, index) => ({ "@type": "ListItem", position: index + 1, name: guide.title, url: footballUrl(guide.slug) })),
        },
      }} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://iptvmzansi.com/en-za" },
        { "@type": "ListItem", position: 2, name: "Football guides", item: footballUrl() },
      ] }} />
    </LongformShell>
  );
}
