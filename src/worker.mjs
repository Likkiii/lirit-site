// Reads Medium for My Writing, on Cloudflare.
// /api/posts gives the newest cards to the site on GitHub Pages. /writing does the same for the Cloudflare preview.
// If Medium is down, the saved cards are used.
import { parseFeed, merge, cards } from './medium.mjs';
import saved from './medium-posts.json';

async function latest(env) {
  try {
    const feed = await fetch(env.FEED, {
      headers: { accept: 'application/rss+xml, text/xml', 'user-agent': 'Mozilla/5.0 (compatible; feed reader)' },
      signal: AbortSignal.timeout(4000), cf: { cacheEverything: true, cacheTtlByStatus: { '200-299': 600, '300-599': 0 } },
    });
    const fresh = feed.ok ? parseFeed(await feed.text()) : [];
    return fresh.length ? { state: 'live', html: cards(merge(fresh, saved)) } : { state: `saved (${feed.status})` };
  } catch (err) { return { state: `saved (${err.name})` }; }
}

export default {
  async fetch(request, env) {
    if (new URL(request.url).pathname === '/api/posts') {
      const { state, html } = await latest(env);
      return new Response(html ?? cards(saved), { headers: {
        'content-type': 'text/html; charset=utf-8', 'access-control-allow-origin': '*', 'access-control-expose-headers': 'x-medium',
        'cache-control': 'public, max-age=300', 'x-medium': state, 'x-robots-tag': 'noindex',
      } });
    }
    const page = await env.ASSETS.fetch(new Request(request.url, { method: request.method === 'HEAD' ? 'HEAD' : 'GET' }));
    if (page.status !== 200 || request.method === 'HEAD') return page;
    const { state, html } = await latest(env);
    const out = html ? new HTMLRewriter().on('[data-post]', { element: x => { x.remove(); } }).on('#posts', { element: x => { x.prepend(html, { html: true }); } }).transform(page) : page;
    const headers = new Headers(out.headers);
    headers.delete('etag');
    headers.set('cache-control', 'public, max-age=0, must-revalidate');
    headers.set('x-medium', state);
    return new Response(out.body, { status: 200, headers });
  },
};
