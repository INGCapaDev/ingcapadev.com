import type { Lang } from '@/i18n/ui';

export interface WritingPost {
  title: string;
  url: string;
  date: Date;
  year: number;
  monthLabel: string;
}

const MONTH_SHORT: Record<Lang, string[]> = {
  en: ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'],
  es: ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'],
};

function decodeXmlEntities(input: string): string {
  return input
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .trim();
}

function extractTag(block: string, tag: string): string | null {
  const regex = new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`, 'i');
  const match = block.match(regex);
  return match ? decodeXmlEntities(match[1]) : null;
}

function parseRssXml(xml: string, lang: Lang): WritingPost[] {
  const posts: WritingPost[] = [];

  // RSS 2.0 <item>
  const itemMatches = xml.matchAll(/<item\b[^>]*>([\s\S]*?)<\/item>/gi);
  for (const match of itemMatches) {
    const block = match[1];
    const title = extractTag(block, 'title');
    const url = extractTag(block, 'link');
    const rawDate = extractTag(block, 'pubDate') || extractTag(block, 'dc:date');
    if (!title || !url || !rawDate) continue;

    const date = new Date(rawDate);
    if (Number.isNaN(date.getTime())) continue;

    posts.push({
      title,
      url,
      date,
      year: date.getUTCFullYear(),
      monthLabel: MONTH_SHORT[lang][date.getUTCMonth()],
    });
  }

  // Atom <entry> fallback
  if (posts.length === 0) {
    const entryMatches = xml.matchAll(/<entry\b[^>]*>([\s\S]*?)<\/entry>/gi);
    for (const match of entryMatches) {
      const block = match[1];
      const title = extractTag(block, 'title');
      const linkMatch = block.match(/<link[^>]+href=["']([^"']+)["']/i);
      const url = linkMatch ? decodeXmlEntities(linkMatch[1]) : extractTag(block, 'id');
      const rawDate = extractTag(block, 'published') || extractTag(block, 'updated');
      if (!title || !url || !rawDate) continue;

      const date = new Date(rawDate);
      if (Number.isNaN(date.getTime())) continue;

      posts.push({
        title,
        url,
        date,
        year: date.getUTCFullYear(),
        monthLabel: MONTH_SHORT[lang][date.getUTCMonth()],
      });
    }
  }

  return posts.sort((a, b) => b.date.getTime() - a.date.getTime());
}

export async function fetchWritingPosts(lang: Lang, limit = 8): Promise<WritingPost[]> {
  const envUrl = import.meta.env.BLOG_RSS_URL as string | undefined;
  const candidates = envUrl
    ? [envUrl]
    : ['https://blog.ingcapadev.com/rss.xml'];

  for (const url of candidates) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 4000);
      const res = await fetch(url, {
        signal: controller.signal,
        headers: { Accept: 'application/rss+xml, application/xml, text/xml' },
      });
      clearTimeout(timeout);

      if (!res.ok) continue;
      const xml = await res.text();
      const parsed = parseRssXml(xml, lang);
      if (parsed.length > 0) {
        return parsed.slice(0, limit);
      }
    } catch {
      // Try next candidate; static build never breaks if RSS is unreachable
    }
  }

  return [];
}
