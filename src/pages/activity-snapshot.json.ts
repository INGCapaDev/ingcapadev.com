import type { APIRoute } from 'astro';
import { loadActivitySnapshot } from '@/lib/github';

export const prerender = true;

export const GET: APIRoute = async () => {
  const loaded = await loadActivitySnapshot();
  if (!loaded) {
    return new Response(null, { status: 404 });
  }

  return new Response(JSON.stringify(loaded.snapshot), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
