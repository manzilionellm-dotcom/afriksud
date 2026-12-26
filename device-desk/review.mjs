// Reviewed entries use existing URLs. The checked-in redirect list is also read
// by Next at startup. A change to a slug must fail the build, never strand a URL.
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

export const { articles, checked, assistance, open, related } =
  JSON.parse(readFileSync(new URL('./reviews.json', import.meta.url), 'utf8'));
export const redirects = JSON.parse(readFileSync(new URL('./redirects.json', import.meta.url), 'utf8'));

export function buildReviews(groups, path) {
  const byQuestion = new Map(), expected = [];
  for (const article of articles) {
    const {topic, task, keep, date, sources, steps, sections, title, description, question, answer, heading, test} = article;
    const group = groups[topic - 1];
    const key = topic + '-' + task;
    assert(group && group.tasks[task - 1] && group.cases[keep - 1] && !byQuestion.has(key));
    assert([title, description, question, answer, heading, test, ...steps, ...sections.flat(), ...sources.flat()]
      .every(s => typeof s === 'string' && s.trim()));
    assert(steps.length >= 2 && sections.length && sources.length);
    assert(sources.every(([, url]) => new URL(url).protocol === 'https:'));
    assert.equal(new Date(date).toISOString().slice(0, 10), date);
    const target = path(topic, task - 1, keep - 1);
    assert.equal(target, article.path);
    byQuestion.set(key, article);
    group.cases.forEach((_, i) => {
      if (i !== keep - 1) expected.push({source: path(topic, task - 1, i), destination: target, permanent: true});
    });
  }
  assert.deepEqual(redirects, expected, 'Check the original and consolidated URLs');
  return byQuestion;
}

export function reviewBody(article, { esc, link, hub, name, brand, home, title, result, docs, locale, links }) {
  const { question, answer, steps, heading, test, sections, date, sources, topic } = article;
  const formatted = new Intl.DateTimeFormat(locale, {dateStyle:'long', timeZone:'UTC'}).format(new Date(date));
  return '<nav class="crumbs">' + link(home, brand) + ' › ' + link(hub, title) + ' › ' +
    link(hub + '#t' + topic, name) + '</nav>' +
    '<article class="review"><h1>' + esc(question) + '</h1><p class="lead">' + esc(answer) + '</p>' +
    '<section class="card"><h2>' + esc(heading) + '</h2><ol>' +
    steps.map(item => '<li>' + esc(item) + '</li>').join('') + '</ol>' +
    '<div class="test"><h2>' + esc(result) + '</h2><p>' + esc(test) + '</p></div></section>' +
    sections.map(([label, text]) => '<section><h2>' + esc(label) + '</h2><p>' + esc(text) + '</p></section>').join('') +
    '<section class="refs"><h2>' + esc(docs) + '</h2><p>' + esc(checked) +
    ' <time datetime="' + date + '">' + esc(formatted) + '</time></p>' +
    sources.map(([label,url]) => link(url, label, 'rel="noreferrer"')).join('') + '</section></article>' +
    '<section><h2>' + esc(related) + '</h2><div class="links">' + links + '</div></section>';
}
