import type { CollectionEntry } from 'astro:content';

type Entry = Pick<CollectionEntry<'blog'>['data'], 'translationKey' | 'locale' | 'pubDate'>;

// The index groups translations. Individual pages and feeds keep their own dates and URLs.
export function groupPosts<T extends { data: Entry }>(posts: readonly T[]) {
  const byKey = new Map<string, T[]>();
  for (const post of posts) {
    const variants = byKey.get(post.data.translationKey) ?? [];
    variants.push(post);
    byKey.set(post.data.translationKey, variants);
  }
  return Array.from(byKey.values(), variants => {
    const primary = variants.find(post => post.data.locale === 'zh') ?? variants[0]!;
    const date = primary.data.pubDate.toISOString().slice(0, 10);
    return { date, primary, other: variants.find(post => post !== primary) };
  }).sort((a, b) => b.date.localeCompare(a.date));
}
