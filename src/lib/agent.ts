// Helfer für Agenten-/LLM-Dateien (llms.txt, llms-full.txt, catalog.json, welten/<slug>.md).
// Alles wird beim Build aus src/data/*.json erzeugt, nie von Hand pflegen.
import { site, guides, products, brands, brandBySlug, productById, priceLabel, priceValue, isInstant, guidesOf, deals, kindLabel, type Product } from './data';

export const abs = (path: string) => new URL(path, site.domain).href;
export const BUILD_DATE = new Date().toISOString().slice(0, 10);

export function priceText(p: Product) {
  const pl = priceLabel(p);
  return pl.verified ? `${pl.text} (geprüft am ${p.priceCheckedAt})` : 'Preis im Shop der Marke';
}

export function productLine(id: string, why?: string) {
  const p = productById(id)!;
  const b = brandBySlug(p.brand);
  const bits = [`[${p.name}](${abs(`/geschenke/${p.id}/`)})`, `von ${b.name}`, priceText(p)];
  if (isInstant(p)) bits.push('sofort per E-Mail');
  if (p.age) bits.push(`Abgabe erst ab ${p.age} Jahren`);
  return `- ${bits.join(' · ')}: ${why || p.why}`;
}

export function guideMarkdown(slug: string) {
  const g = guides.find((x) => x.slug === slug)!;
  const out: string[] = [];
  out.push(`# ${g.h1}`, '', `> ${g.description}`, '', `Raum: ${g.room} · Quelle: ${abs(`/welten/${g.slug}/`)} · Stand: ${g.updated} · Preise in Euro inkl. MwSt., ohne Versand`, '');
  g.intro.forEach((p) => out.push(p, ''));
  out.push('## Geschenke', '');
  if (g.picks.length) g.picks.forEach((pk) => out.push(productLine(pk.product, pk.why)));
  else out.push('Dieser Raum wird gerade eingeräumt. Geschenke erscheinen hier, sobald ihr Preis im Shop der Marke geprüft ist.');
  if (g.tips?.length) { out.push('', '## Tipps', ''); g.tips.forEach((t) => out.push(`- ${t}`)); }
  if (g.faq?.length) { out.push('', '## Häufige Fragen', ''); g.faq.forEach(([q, a]) => out.push(`**${q}**`, a, '')); }
  out.push('', `Werbehinweis: Links zu Marken können Werbelinks sein. ${site.name} erhält dann eine Provision, der Preis bleibt gleich. ${abs('/werbehinweis/')}`);
  return out.join('\n');
}

export function catalog() {
  return {
    name: site.name, url: site.domain, description: site.description, tagline: site.tagline,
    language: site.language, currency: site.currency, market: site.market, generated: BUILD_DATE,
    disclosure: abs('/werbehinweis/'),
    notes: [
      'Der Weihnachtsmann-Store verkauft nichts. Gekauft wird im Shop der jeweiligen Marke.',
      'Preise stehen nur dabei, wenn sie im Shop der Marke geprüft wurden (priceCheckedAt). Endpreise in Euro inkl. MwSt., ohne Versand. Immer den aktuellen Preis im Shop bestätigen.',
      'buyUrl ist eine Weiterleitung zum Shop der Marke und kann Affiliate-Tracking enthalten.',
      'Keine Amazon-Links.',
    ],
    guides: guides.map((g) => ({
      slug: g.slug, room: g.room, title: g.h1, description: g.description, group: g.group,
      url: abs(`/welten/${g.slug}/`), markdown: abs(`/welten/${g.slug}.md`), updated: g.updated,
      recipients: g.finder?.recipients ?? [], interests: g.finder?.interests ?? [],
      products: g.picks.map((pk) => pk.product),
    })),
    products: products.map((p) => {
      const b = brandBySlug(p.brand);
      return {
        id: p.id, name: p.name, brand: b.name, brandUrl: b.url, brandKind: kindLabel[b.kind] ?? b.kind, country: b.country,
        url: abs(`/geschenke/${p.id}/`), buyUrl: abs(`/go/${p.id}/`),
        priceEUR: typeof p.price === 'number' && p.priceCheckedAt ? p.price : null,
        priceFromEUR: typeof p.priceFrom === 'number' && p.priceCheckedAt ? p.priceFrom : null,
        priceCheckedAt: p.priceCheckedAt ?? null, sortPrice: priceValue(p),
        instantDelivery: isInstant(p), minimumAge: p.age ?? null, collection: p.kind === 'sammlung',
        recipients: p.recipients, interests: p.interests, categories: b.categories,
        description: p.what, whyGift: p.why, art: p.art || 'gift', image: p.image ? abs(p.image) : null,
        draft: p.status !== 'geprueft',
        guides: guidesOf(p.id).map((g) => g.slug),
      };
    }),
    brands: brands.map((b) => ({ name: b.name, url: b.url, kind: kindLabel[b.kind] ?? b.kind, country: b.country, sells: b.sells, categories: b.categories, page: abs('/marken/') })),
    blackFriday: { date: deals.blackFriday, cyberMonday: deals.cyberMonday, page: abs('/black-friday/'), lastUpdated: deals.lastUpdated, deals: deals.deals.length },
  };
}
