// Reads Lirit's Medium feed and turns it into cards. Used by build.mjs (the copy saved in the page)
// and by src/worker.mjs (which refreshes the cards when someone opens My Writing).
import { icons } from './art.mjs';

export const feedUrl = profile => profile.replace('medium.com/', 'medium.com/feed/');
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const named = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', hellip: '…', mdash: '—', ndash: '–', lsquo: '‘', rsquo: '’', ldquo: '“', rdquo: '”' };
const point = n => n > 0 && n <= 0x10ffff ? String.fromCodePoint(n) : '';
const decode = s => s.replace(/&(#x[\da-f]+|#\d+|\w+);/gi, (all, x) => x[0] !== '#' ? named[x] ?? all : point(/^#x/i.test(x) ? parseInt(x.slice(2), 16) : +x.slice(1)));
const plain = html => decode(html.replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();
const tag = (xml, name) => {
  const m = xml.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`));
  if (!m) return '';
  const cdata = m[1].match(/^\s*<!\[CDATA\[([\s\S]*?)\]\]>\s*$/);
  return cdata ? cdata[1] : decode(m[1]);
};

export const words = 30; // how many opening words each card shows
export function parseFeed(xml) {
  return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map(([, item]) => {
    const html = tag(item, 'content:encoded') || tag(item, 'description');
    const url = tag(item, 'link').trim().split('?')[0];
    const image = decode(html.match(/<img[^>]+src="(https:\/\/[^"]+)"/)?.[1] ?? '');
    const text = [...html.matchAll(/<p(?:\s[^>]*)?>([\s\S]*?)<\/p>/g)].map(p => plain(p[1])).filter(Boolean).join(' ').split(' ');
    const date = new Date(tag(item, 'pubDate'));
    return {
      id: url.match(/([\da-f]{8,})$/)?.[1] ?? url, title: plain(tag(item, 'title')), url,
      date: isNaN(date) ? '' : date.toISOString(),
      image: /^https:\/\/([\w-]+\.)*medium\.com\/(?!_\/stat)/.test(image) ? image : '',
      text: text.length > words ? text.slice(0, words).join(' ').replace(/[\s,;:.–—-]+$/, '') + '…' : text.join(' '),
      reply: !item.includes('<category>') && !image && text.length < 120, // short comments on other people's posts
    };
  }).filter(p => p.title && !p.reply && /^https:\/\/([\w-]+\.)*medium\.com\//.test(p.url));
}
// the feed only carries the newest ten, so older saved ones are kept
export const merge = (fresh, saved) => [...fresh, ...saved.filter(o => !fresh.some(n => n.id === o.id))].sort((a, b) => b.date.localeCompare(a.date));

const day = iso => iso ? new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' }) : '';
export const cards = posts => posts.map(p => `<a class="cover pic post" data-post href="${esc(p.url)}" target="_blank" rel="noopener">${p.image ? `<img src="${esc(p.image)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">` : ''}<div><small>${day(p.date)}</small><h2>${esc(p.title)}</h2><p>${esc(p.text)}</p><span class="go">${icons.medium}Read on Medium${icons.go}</span></div></a>`).join('');
