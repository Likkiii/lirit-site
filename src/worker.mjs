// Runs only for My Writing. Puts the newest Medium posts into the page. If Medium is down, the saved cards stay.
import { parseFeed, merge, cards } from './medium.mjs';
import saved from './medium-posts.json';

export default {
  async fetch(request, env) {
    const page = await env.ASSETS.fetch(new Request(request.url, { method: request.method === 'HEAD' ? 'HEAD' : 'GET' }));
    if (page.status !== 200 || request.method === 'HEAD') return page;
    let state = 'saved', out = page;
    try {
      const feed = await fetch(env.FEED, {
        headers: { accept: 'application/rss+xml, text/xml', 'user-agent': 'Mozilla/5.0 (compatible; feed reader)' },
        signal: AbortSignal.timeout(4000), cf: { cacheEverything: true, cacheTtlByStatus: { '200-299': 600, '300-599': 0 } },
      });
      const fresh = feed.ok ? parseFeed(await feed.text()) : [];
      if (fresh.length) {
        const html = cards(merge(fresh, saved));
        out = new HTMLRewriter().on('[data-post]', { element: x => { x.remove(); } }).on('#posts', { element: x => { x.prepend(html, { html: true }); } }).transform(page);
        state = 'live';
      } else state = `saved (${feed.status})`;
    } catch (err) { state = `saved (${err.name})`; }
    const headers = new Headers(out.headers);
    headers.delete('etag');
    headers.set('cache-control', 'public, max-age=0, must-revalidate');
    headers.set('x-medium', state);
    return new Response(out.body, { status: 200, headers });
  },
};
