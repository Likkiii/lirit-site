# Lirit's site

Four pages: Home, Fitness Coaching, My Writing, Achievements.

- **Words and links:** edit `content.mjs`.
- **Photos:** put them in `images/` using the slot name (`main.jpg`, `reel-1.jpg`, `captain.jpg`, ...). The slots are listed in `content.mjs`.
- **Build:** `npm run build`. The finished site lands in `dist/`, and it prints what is still missing. Needs Node and `cwebp` (`brew install webp`).
- **Publish:** `npm run publish-site`. Builds, then puts it on the `gh-pages` branch, which GitHub Pages shows at https://lirit16.github.io.
- **Medium updater:** `npm run deploy-worker`. Only needed after changing `src/worker.mjs` or `src/medium.mjs`. Runs on Cloudflare and needs a login (`npx wrangler login`).

## Good to know

- `site.background` in `content.mjs` switches Home, My Writing and Achievements between `'dark'` and `'white'`. Fitness Coaching is always black and red.
- `site.hidden: true` asks Google not to list the site. The Cloudflare preview is always kept out of Google.
- `achievements.short: false` brings the full achievement text back.
- My Writing gets the newest Medium posts from the Cloudflare updater (`site.postsFrom`) when someone opens the page. If that is down, it shows the posts saved in `src/medium-posts.json`, which every build refreshes. Medium only shares the newest 10 posts.
- `saved/` holds full copies of earlier designs.
- `static/` files go on the site as they are. Keep the `google...html` file there: it proves to Google Search Console that the site is Lirit's.
