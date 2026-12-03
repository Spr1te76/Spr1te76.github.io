import { getCollection, type CollectionEntry } from 'astro:content';

export type BlogPost = CollectionEntry<'blog'>;

export interface ReadingStats {
  words: number;
  minutes: number;
  label: string;
}

export function getReadingStats(rawBody = ''): ReadingStats {
  const cleaned = rawBody
    .replace(/```[\s\S]*?```/g, (block) => {
      // Count code lines lightly so heavy technical write-ups reflect realistic reading time
      const codeWords = block.split(/\s+/).filter(Boolean).length;
      return 'word '.repeat(Math.ceil(codeWords * 0.45));
    })
    .replace(/[#>*_`~\[\]()!-]/g, ' ');

  const cjkChars = (cleaned.match(/[\u4e00-\u9fa5\u3040-\u30ff]/g) || []).length;
  const latinWords = cleaned
    .replace(/[\u4e00-\u9fa5\u3040-\u30ff]/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length;

  const totalUnits = cjkChars + latinWords;
  const minutes = Math.max(1, Math.round(totalUnits / 320));
  return {
    words: totalUnits,
    minutes,
    label: `${minutes} MIN READ · ${totalUnits.toLocaleString()} 字`,
  };
}

export function formatDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}.${m}.${d}`;
}

export function formatShortDate(date: Date): string {
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${m}-${d}`;
}

export async function getSortedPosts(): Promise<BlogPost[]> {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export function getAllTags(posts: BlogPost[]): { tag: string; count: number }[] {
  const map = new Map<string, number>();
  for (const post of posts) {
    for (const tag of post.data.tags) {
      map.set(tag, (map.get(tag) || 0) + 1);
    }
  }
  return Array.from(map.entries())
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}
