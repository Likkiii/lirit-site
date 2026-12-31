// Puts the built site on the gh-pages branch, which GitHub Pages shows at site.url
import { execFileSync } from 'node:child_process';
import { cpSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const git = (cwd, ...a) => execFileSync('git', a, { cwd, encoding: 'utf8' }).trim();
const remote = git('.', 'remote', 'get-url', 'origin');
const who = ['name', 'email'].map(k => ['-c', `user.${k}=${git('.', 'config', `user.${k}`)}`]).flat();
const dir = mkdtempSync(join(tmpdir(), 'lirit-site-'));
cpSync('dist', dir, { recursive: true });
writeFileSync(join(dir, '.nojekyll'), '');
git(dir, 'init', '-q', '-b', 'gh-pages');
git(dir, 'add', '-A');
git(dir, ...who, 'commit', '-q', '-m', `Site built from ${git('.', 'rev-parse', '--short', 'HEAD')}`);
git(dir, 'push', '-q', '--force', remote, 'gh-pages'); // this branch only ever holds the built site
rmSync(dir, { recursive: true, force: true });
console.log('Published to the gh-pages branch. GitHub takes a minute or two to show it.');
