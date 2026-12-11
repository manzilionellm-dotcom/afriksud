"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { FootballCategory } from "../../lib/seo/football-guides";
import styles from "./football.module.css";

type Summary = {
  slug: string;
  category: FootballCategory;
  title: string;
  description: string;
  country?: string;
};

export function FootballGuideFinder({ guides, categories }: {
  guides: Summary[];
  categories: { id: FootballCategory; label: string; description: string }[];
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const filtered = useMemo(() => {
    const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
    return guides.filter((guide) => {
      const text = (guide.title + " " + guide.description + " " + (guide.country ?? "")).toLowerCase();
      return (category === "all" || guide.category === category) && words.every((word) => text.includes(word));
    });
  }, [category, guides, query]);

  return (
    <section className={styles.finder} aria-labelledby="find-a-guide">
      <h2 id="find-a-guide">Find your football guide</h2>
      <div className={styles.controls}>
        <label>Country, team or problem
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try Australia, Chiefs or activation" />
        </label>
        <label>Topic
          <select value={category} onChange={(event) => setCategory(event.target.value)}>
            <option value="all">All topics</option>
            {categories.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
          </select>
        </label>
      </div>
      <p className={styles.resultCount} role="status">{filtered.length} of {guides.length} guides</p>
      {filtered.length === 0 && <p>Try a country name or a shorter search. You can also choose “All topics”.</p>}
      {categories.map((item) => {
        const group = filtered.filter((guide) => guide.category === item.id);
        if (!group.length) return null;
        return (
          <section key={item.id} id={item.id} aria-labelledby={"category-" + item.id}>
            <h2 id={"category-" + item.id}>{item.label}</h2>
            <p>{item.description}</p>
            <ul className={styles.cards}>
              {group.map((guide) => (
                <li key={guide.slug} className={styles.card}>
                  <h3><Link href={"/en-za/football/" + guide.slug}>{guide.title}</Link></h3>
                  <p>{guide.description}</p>
                  {guide.country && <span className={styles.country}>{guide.country}</span>}
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </section>
  );
}
