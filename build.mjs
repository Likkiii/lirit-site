// Turns content.mjs + images/ into a finished website in dist/
import { mkdirSync, rmSync, cpSync, readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { site, links, photos, home, writing, coaching, achievements } from './content.mjs';
import { covers, icons, pitch } from './src/art.mjs';
import { feedUrl, parseFeed, merge, cards } from './src/medium.mjs';

const root = decodeURIComponent(new URL('.', import.meta.url).pathname);
process.chdir(root);
rmSync('dist', { recursive: true, force: true });
mkdirSync('dist/images', { recursive: true });
for (const [a, b] of [['fonts', 'dist/fonts'], ['src/style.css', 'dist/style.css'], ['src/app.js', 'dist/app.js']]) cpSync(a, b, { recursive: true });
if (existsSync('src/share.png')) cpSync('src/share.png', 'dist/share.png');

const e = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
// headings: *bold*  and  ~bold with a hand-drawn line~
const stroke = '<svg viewBox="0 0 200 14" preserveAspectRatio="none" aria-hidden="true"><path d="M3 9C50 3 130 2 197 5M28 12.5C80 8 130 7.500 176 9"/></svg>';
const t = s => e(s).replace(/\*(.+?)\*/g, '<b>$1</b>').replace(/~(.+?)~/g, `<b class="mark-up">$1${stroke}</b>`);
const ext = 'target="_blank" rel="noopener"';
const missing = [];
const need = (value, what) => { if (value == null) missing.push(what); return value != null; };

// ---------- photos: use the real one if it exists, a labelled stand-in if not
const files = readdirSync('images');
const pics = {};
const wide = f => { try { return +execFileSync('sips', ['-g', 'pixelWidth', f]).toString().match(/pixelWidth: (\d+)/)[1]; } catch { return 9999; } };
for (const slot in photos) {
  const src = files.find(f => new RegExp(`^${slot}\\.(jpe?g|png|webp)$`, 'i').test(f));
  if (!src) { missing.push((photos[slot].optional ? 'Optional photo: ' : 'Photo: ') + `${photos[slot].label} (save as images/${slot}.jpg)`); continue; }
  try {
    execFileSync('cwebp', ['-quiet', '-metadata', 'none', '-q', String(photos[slot].quality ?? 78), ...(wide(`images/${src}`) > (photos[slot].width ?? 1200) ? ['-resize', String(photos[slot].width ?? 1200), '0'] : []), `images/${src}`, '-o', `dist/images/${slot}.webp`]);
    pics[slot] = `images/${slot}.webp`;
  } catch {
    cpSync(`images/${src}`, `dist/images/${src}`);
    pics[slot] = `images/${src}`;
  }
}
const photo = (slot, { eager = false, over = '' } = {}) => {
  const p = photos[slot];
  const inner = pics[slot]
    ? `<img src="${pics[slot]}" alt="${e(p.alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}>`
    : `<div class="ph">${slot === 'main' ? '<b>16</b>' : icons[p.icon ?? 'camera']}<span>${e(p.label)}</span></div>`;
  const badge = pics[slot] && slot.startsWith('reel') ? `<i class="play">${icons.play}</i>` : '';
  return `<div class="photo" style="aspect-ratio:${p.shape}">${inner}${badge}${over}</div>`;
};

const list = Object.entries({ instagram: 'Instagram', youtube: 'YouTube', medium: 'Medium', substack: 'Substack', linkedin: 'LinkedIn', email: 'Email' });
const chipList = skip => `<ul class="chips">${list.filter(([k]) => links[k] && k !== skip).map(([k, name]) => `<li><a class="${k}" href="${k === 'email' ? 'mailto:' + links.email : links[k]}" ${k === 'email' ? '' : ext}>${icons[k]}${name}</a></li>`).join('')}</ul>`;
const chips = chipList();
const dm = (text, cls = 'btn') => `<a class="${cls}" href="${links.dm}" ${ext}>${icons.instagram}${e(text)}</a>`;
const out = (text, url, cls = 'btn line') => `<a class="${cls}" href="${url}" ${ext}>${e(text)}${icons.go}</a>`;
const tabs = [['index', 'Home', 'home'], ['coaching', 'Fitness Coaching', 'coaching'], ['writing', 'My Writing', 'writing'], ['achievements', 'Achievements', 'achievements']];

const white = site.background === 'white';

// ---------- page shell
const logo = readFileSync('src/logo.svg', 'utf8').trim(); // handwritten L16, same as the icon in static/
const page = ({ file, title, body, lead, foot = 'someone sponsor futsal shoes pls', theme = '#080b09', look = '' }) => {
  const light = file !== 'coaching' && white;
  const skin = file === 'coaching' ? '' : white ? 'light' : 'night';
  const abs = site.url ? site.url.replace(/\/$/, '') : '';
  writeFileSync(`dist/${file}.html`, `<!doctype html>
<html lang="en"${skin && ` class="${skin}"`}><head><meta charset="utf-8">${site.hidden ? '<meta name="robots" content="noindex,nofollow">' : ''}
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${e(title)}</title>
<meta name="description" content="${e(site.description)}">
<meta property="og:type" content="website"><meta property="og:title" content="${e(title)}">
<meta property="og:description" content="${e(site.description)}">
<meta property="og:image" content="${abs ? abs + '/' : ''}share.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
${abs ? `<link rel="canonical" href="${abs}/${file === 'index' ? '' : file + '.html'}"><meta property="og:url" content="${abs}/${file === 'index' ? '' : file + '.html'}">` : ''}
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="${light ? '#ffffff' : theme}">
<link rel="icon" href="favicon.ico?v=3" sizes="16x16 32x32 48x48"><link rel="icon" type="image/png" href="icon-192.png?v=3" sizes="192x192"><link rel="icon" type="image/png" href="icon-512.png?v=3" sizes="512x512"><link rel="apple-touch-icon" href="apple-touch-icon.png?v=3">
<meta property="og:site_name" content="Lirit Ajeesh">
${file === 'index' && abs ? `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebSite', '@id': `${abs}/#site`, name: 'Lirit Ajeesh', alternateName: ['Lirit', 'L16', 'lirit16.github.io'], url: `${abs}/` },
    { '@type': 'Person', '@id': `${abs}/#lirit`, name: 'Lirit Ajeesh', url: `${abs}/`, sameAs: [links.instagram, links.youtube, links.linkedin, links.medium, links.substack].filter(Boolean) },
  ] })}</script>` : ''}
<link rel="preload" href="fonts/montserrat.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="fonts/sans.woff2" as="font" type="font/woff2" crossorigin>
${lead && pics[lead] ? `<link rel="preload" href="${pics[lead]}" as="image" fetchpriority="high">` : ''}
<link rel="stylesheet" href="style.css">
<script>document.documentElement.classList.add("js")</script>
</head><body class="${file === 'writing' ? 'essays' : file}${look && ` ${look}`}">
<a class="skip" href="#main">Skip to content</a>
<header class="top">
  <a class="logo" href="index.html" aria-label="Lirit Ajeesh, home">${logo}</a>
  <nav class="tabs" aria-label="Main">${tabs.map(([p, name, icon]) => `<a${p === 'coaching' ? ' class="hot"' : ''} href="${p}.html"${p === file ? ' aria-current="page"' : ''}>${icons[icon]}<span>${name}</span></a>`).join('')}</nav>
  ${dm('DMs open', 'open')}
  <div class="sprint" aria-hidden="true"><i id="sprint"></i></div>
</header>
<main id="main">${body}</main>
<footer>${foot ? `<p class="hand">${e(foot)}</p>` : ''}</footer>
<script src="app.js" defer></script>
</body></html>`);
};

// ---------- HOME
const h = home.hero;
const reel = r => {
  need(r.role, `Your role on the reel "${r.title}"`);
  return `<li><a class="reel" href="${r.url}" ${ext}>
    ${photo(r.photo)}<h3>${e(r.title)}</h3><p>${e(r.story)}</p>${r.role ? `<p class="role">My role: ${e(r.role)}</p>` : ''}
    <span class="go">Watch the reel${icons.go}</span></a></li>`;
};
const cover = (x, icon, cta) => pics[x.photo] ? `<a class="cover pic" href="${x.url}" ${ext}>
  <img src="${pics[x.photo]}" alt="${e(photos[x.photo].alt)}" loading="lazy" decoding="async"><div><h3>${e(x.title)}</h3><p>${e(x.teaser)}</p><span class="go">${icons[icon]}${cta}${icons.go}</span></div></a>` : `<a class="cover ${x.cover}" href="${x.url}" ${ext}>
  <h3>${e(x.title)}</h3>${covers[x.cover] ?? ''}<p>${e(x.teaser)}</p><span class="go">${icons[icon]}${cta}${icons.go}</span></a>`;

const say = `<section class="say" id="say-hi"><div class="wrap">
  <h2>${t(home.contact)}</h2><p>${e(home.contactLine)}</p>
  <div class="row">${dm(h.dm)}${links.email ? `<a class="btn line" href="mailto:${links.email}">${icons.email}${e(links.email)}</a>` : ''}</div>${chipList('email')}
</div></section>`;

page({ file: 'index', title: site.title, lead: 'main', foot: home.thanks, body: `
<section class="hero">${pitch}<div class="wrap">
  <div class="hero-photo">${photo('main', { eager: true })}<p class="hand">${e(h.note)}</p></div>
  <div class="hero-text">
    <h1>${e(h.hello)} <b>${e(site.name)}</b></h1>
    <p class="rotor"><span class="sr">${e(h.words.join(', '))}</span><span aria-hidden="true" data-nosnippet data-words="${e(h.words.join('|'))}">${e(h.words[0])}</span></p>
    <p class="intro">${e(h.what)} ${e(h.sub)}</p>
    <div class="row">${dm(h.dm)}<a class="btn line" href="#made">${e(h.see)}</a></div>
    <a class="now" href="coaching.html">${pics['fitness-thumb'] ? `<i style="background-image:url(${pics['fitness-thumb']})"></i>` : ''}<span><small>${e(h.now.line)}</small><strong>${e(h.now.what)}</strong></span><em>${e(h.now.go)}${icons.go}</em></a>
  </div>
  ${chips}
</div></section>

<section class="made" id="made"><div class="wrap">
  <h2>${t(home.reelsTitle)}</h2><p class="hand">${e(home.reelsNote)}</p>
  <ul class="reels">${home.reels.map(reel).join('')}</ul>
  <h3 class="mini">${e(home.moreTitle)} <span>${e(home.moreAside)}</span></h3>
  <ul class="more">${home.more.map(m => `<li><a href="${m.url}" ${ext}><span>${e(m.kind)}</span><strong>${e(m.caption)}</strong>${icons.go}</a></li>`).join('')}</ul>
</div></section>

<section class="yt"><div class="wrap">
  <a href="${links.youtube}" ${ext} tabindex="-1" aria-hidden="true">${photo('youtube')}</a>
  <div><h2>${t(home.youtube.title)}</h2><p>${e(home.youtube.line)}</p><a class="btn line" href="${links.youtube}" ${ext}>${icons.youtube}${e(home.youtube.button)}</a></div>
</div></section>

<section class="teaser"><div class="wrap"><a class="lime" href="coaching.html">${pics.fitness ? `<img class="lime-pic" src="${pics.fitness}" alt="" loading="lazy" decoding="async">` : ''}
  <h2>${t(home.coaching.title)}</h2><p>${e(home.coaching.line)}</p><span class="btn">${icons.coaching}${e(home.coaching.button)}</span></a></div></section>

<section class="writing" id="writing"><div class="wrap">
  <div class="stack"><div><h2>${t(writing.title)}</h2><p>${e(writing.line)}</p><a class="btn line" href="writing.html">${icons.writing}${e(writing.page.all)}</a></div>${cover(writing.essays[0], 'medium', 'Read on Medium')}</div>
  <div class="stack">${writing.essays.slice(1).map(x => cover(x, 'medium', 'Read on Medium')).join('')}${cover({ ...writing.substack, url: links.substack, cover: 'stack' }, 'substack', 'Read on Substack')}</div>
</div></section>

<section class="wins"><div class="wrap">
  <div><h2>${t(home.winsTitle)}</h2><a class="btn line" href="achievements.html">${icons.achievements}${e(home.winsButton)}</a></div>
  <ul>${home.wins.map(j => `<li><strong>${e(j.big)}</strong><span>${e(j.small)}</span></li>`).join('')}</ul>
</div></section>

<section class="note"><div class="wrap"><h2 class="hand">${e(home.noteTitle)}</h2>${home.note.split('\n').map(p => `<p>${e(p)}</p>`).join('')}</div></section>
${say}` });

// ---------- MY WRITING: newest Medium posts, saved here and refreshed live by src/worker.mjs
const store = 'src/medium-posts.json';
let posts = existsSync(store) ? JSON.parse(readFileSync(store, 'utf8')) : [];
try {
  const feed = await fetch(feedUrl(links.medium), { signal: AbortSignal.timeout(8000) });
  if (feed.ok) posts = merge(parseFeed(await feed.text()), posts);
  else console.log(`Medium answered ${feed.status}, using the saved posts`);
} catch { console.log('Medium could not be reached, using the saved posts'); }
writeFileSync(store, JSON.stringify(posts, null, 2) + '\n');
page({ file: 'writing', title: 'My Writing. Essays by Lirit Ajeesh.', body: `
<section class="a-top"><div class="wrap"><h1>${t(writing.page.title)}</h1><p class="sub">${e(writing.line)}</p></div></section>
<section class="feed"><div class="wrap"><p class="hand">${e(writing.page.note)}</p>
  <div class="posts" id="posts" data-from="${e(site.postsFrom)}">${cards(posts)}</div>
  <div class="row"><a class="btn" href="${links.medium}" ${ext}>${icons.medium}${e(writing.page.follow)}</a>${links.substack ? `<a class="btn line" href="${links.substack}" ${ext}>${icons.substack}Read on Substack</a>` : ''}</div>
</div></section>
${say}` });

// ---------- FITNESS COACHING
const c = coaching;
need(c.speedStory, 'Your own speed story');
need(c.drills, 'Three drills you actually use');
need(c.proof, 'Speed proof: a sprint video or before and after times');
need(c.homeWorkoutReel, 'Link to the home workouts reel');
need(c.testimonials, 'Testimonials, only once you have real ones');
need(links.email, 'Email address (the email icon is hidden until then)');
need(site.url, 'Final web address (for the share preview)');
missing.push('Price for training, if you want one shown (it says "DM for details" now)');

const goal = (g, id, extra = '') => `<article id="${id}"><h3>${e(g.title)}</h3><p>${e(g.line)}</p><ul>${g.list.map(x => `<li>${e(x)}</li>`).join('')}</ul>${extra}${dm(`DM me “${g.word}”`, 'btn')}</article>`;
page({ file: 'coaching', title: 'Fitness Coaching. Start your transformation with Lirit.', lead: 'fitness', foot: '', theme: '#090506', look: c.fonts, body: `
<section class="c-hero"><div class="wrap">
  <h1>${t(c.title)}</h1><p class="sub">${e(c.topLine)}</p><p class="start"><b>${e(c.start.big)}</b> ${e(c.start.line)}</p>${dm(c.button, 'btn')}
</div><div class="lead">${photo('fitness', { eager: true })}</div></section>

<section class="story"><div class="wrap">
  <div class="tell"><h2>${t(c.journeyTitle)}</h2><p>${e(c.journey)}</p><blockquote class="hand">“${e(c.quote)}”</blockquote>
  ${c.speedStory ? `<p>${e(c.speedStory)}</p>` : ''}
  <div class="row">${out('Watch that reel', c.quoteReel)}${out('My physique, May 2026', c.physiqueReel)}${c.proof ? out(c.proof.text, c.proof.url) : ''}</div></div>
  ${c.journeyPhotos.length ? `<div class="pair n${c.journeyPhotos.length} ${c.journeyLook}">${c.journeyPhotos.map(p => photo(p, { over: c.journeyMarker && existsSync(`src/marker-${p}.svg`) ? readFileSync(`src/marker-${p}.svg`, 'utf8') : '' })).join('')}</div>` : ''}
</div></section>

<section class="law" id="lean-is-law"><div class="wrap">
  <a class="law-reel" href="${c.philosophy.reel}" ${ext}>${photo(c.philosophy.photo)}<span class="go">Watch the reel${icons.go}</span></a>
  <div><h2>${t(c.philosophy.title)}</h2>${c.philosophy.text.map(p => `<p>${e(p)}</p>`).join('')}<p class="more-dm">${e(c.philosophy.more)}</p>${dm(`DM me “${c.philosophy.word}”`, 'btn')}</div>
</div></section>

<section class="goals"><div class="wrap"><h2>${t(c.helpTitle)}</h2>
  <div class="two">${goal(c.faster, 'faster')}${goal(c.build, 'build', c.homeWorkoutReel ? `<p>${out('Free taster: home workouts', c.homeWorkoutReel)}</p>` : '')}</div>
  ${c.drills ? `<h3 class="mini">Three drills I actually use</h3><ul class="drills">${c.drills.map(d => `<li><strong>${e(d.name)}</strong> ${e(d.line)}</li>`).join('')}</ul>` : ''}
</div></section>

<section class="how"><div class="wrap"><h2>${t(c.howTitle)}</h2><ol>${c.how.map(s => `<li>${e(s)}</li>`).join('')}</ol></div></section>

${c.testimonials ? `<section><div class="wrap"><h2>What people said</h2>${c.testimonials.map(t => `<blockquote><p>${e(t.text)}</p><cite>${e(t.name)}</cite></blockquote>`).join('')}</div></section>` : ''}

<section class="faq"><div class="wrap"><h2>Quick <b>questions</b></h2><div>${c.faq.map(q => `<details><summary>${e(q.q)}<i aria-hidden="true"></i></summary><p>${e(q.a)}</p></details>`).join('')}
<p class="legal">${e(c.disclaimer)}</p></div></div></section>
${say}` });

// ---------- ACHIEVEMENTS
const a = achievements, col = a.college, sch = a.school;
const words = x => a.short && x.short ? x.short : x.text ?? x.note;
const row = r => `<article class="row"><div><h3>${e(r.title)}</h3><p>${e(words(r))}</p></div><ul>${r.wins.map(([big, small, when]) => `<li class="${small.toLowerCase().replace(/ /g, '-')}"><strong>${e(big)}</strong><span>${e(small)}</span>${when ? `<em>${e(when)}</em>` : ''}</li>`).join('')}</ul></article>`;
// a name in a hook can link to that person's Instagram
const hook = x => x.person ? e(x.hook).replace(new RegExp(x.person.name.replace(/ /g, '\\s')), m => `<a class="who" href="${x.person.url}" ${ext} data-handle="${e(x.person.handle)} on Instagram">${m}</a>`) : e(x.hook);
const item = x => `<div${x.look ? ` class="${x.look}"` : ''}><dt>${x.look === 'tedx' ? e(x.title).replace('TEDx', '<b>TEDx</b>') : e(x.title)}</dt><dd><b>${hook(x)}</b>${a.short && x.role ? `<strong>${e(x.role)}</strong>` : ''}<p>${e(words(x))}</p>${x.more ? `<a class="btn" href="${x.more.url}" ${ext}>${icons.instagram}${e(x.more.text)}</a>` : ''}</dd>${a.short && x.steps ? `<dd class="steps"><ol>${x.steps.map(([b, c]) => `<li><strong>${e(b)}</strong><span>${e(c)}</span></li>`).join('')}</ol><ul>${x.highlights.map(h => `<li>${e(h)}</li>`).join('')}</ul></dd>` : ''}</div>`;
page({ file: 'achievements', title: 'Achievements. How Lirit got here.', look: a.short ? 'brief' : '', body: `
<section class="a-top"><div class="wrap"><h1>${t(a.title)}</h1><p class="sub">${e(a.line)}</p></div></section>

<section class="half"><div class="wrap"><div class="name"><h2>${e(col.name)}</h2><p class="hand">${e(col.half)}</p></div><p>${e(col.what)}</p>
  <div class="bento">
    <article class="cap">${photo('captain')}<div><h3>${e(col.captain.title)}</h3><p>${e(col.captain.where)}<br>${e(col.captain.when)}</p></div></article>
    <article class="rev">${photo('revels')}<div><h3>${e(col.revels.title)}</h3><p>${e(words(col.revels))}</p></div></article>
    ${col.rows.map(row).join('')}
  </div>
  <dl class="also">${col.items.map(item).join('')}</dl></div></section>

<section class="half school"><div class="wrap"><div class="name"><h2>${e(sch.name)}</h2><p class="hand">${e(sch.half)}</p></div><p>${e(sch.what)}</p>
  <div class="bento">
    <article class="boy"><h3>${e(sch.headboy.title)}</h3><p>${e(words(sch.headboy))}</p></article>
    ${sch.rows.map(row).join('')}
  </div>
  <p class="cert">${e(a.certificates)}</p>
  <a class="btn line" href="${links.linkedin}" ${ext}>${icons.linkedin}${e(a.linkedin)}</a>
</div></section>
${say}` });

cpSync('static', 'dist', { recursive: true }); // files that go on the site as they are, like Google’s ownership check
writeFileSync('dist/_headers', '/*\n  X-Robots-Tag: noindex, nofollow\n'); // only Cloudflare reads this, so the preview stays out of Google
if (site.url && !site.hidden) {
  const at = ['', 'coaching.html', 'writing.html', 'achievements.html'].map(p => `<url><loc>${site.url}/${p}</loc></url>`).join('');
  writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${at}</urlset>\n`);
  writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${site.url}/sitemap.xml\n`);
}
console.log(`Built dist/\n\nStill needed from Lirit:\n${missing.map(m => '  [ ] ' + m).join('\n')}`);
