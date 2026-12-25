/**
 * Vẽ ảnh chia sẻ mạng xã hội (1200×630) cho từng ngôn ngữ.
 *
 * Ảnh dùng lại stylesheet của trang ở theme tối và hệ mặt trời của hero, nên
 * đổi màu hay đổi hình ở trang thì chạy lại `npm run social` là ảnh khớp theo.
 * Cần Chrome cài sẵn trên máy; đặt `CHROME_BIN` nếu lệnh không tên
 * `google-chrome`.
 */
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import vi from '../content/vi.mjs';
import en from '../content/en.mjs';
import { site } from '../content/shared.mjs';
import { mark, orbitStage } from './figures.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const temporary = mkdtempSync(join(tmpdir(), 'binean-social-'));
const chrome = process.env.CHROME_BIN || 'google-chrome';
const sheet = (name) => pathToFileURL(join(root, 'assets', 'css', name)).href;
const esc = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

const card = (L) => {
  const hero = L.pages.home.blocks.find((block) => block.type === 'hero');
  return `<!doctype html>
<html lang="${L.locale.code}" data-theme="dark">
<meta charset="utf-8">
<title>${esc(L.pages.home.seo.title)}</title>
<link rel="stylesheet" href="${sheet('fonts.css')}">
<link rel="stylesheet" href="${sheet('style.css')}">
<style>
html, body { width: 1200px; height: 630px; overflow: hidden; }
body {
  display: grid;
  grid-template-columns: 640px 1fr;
  align-items: center;
  padding: 0 28px 0 76px;
  background:
    radial-gradient(640px 420px at 86% 46%, rgba(45, 212, 191, 0.16), transparent 70%),
    radial-gradient(520px 360px at 0% 0%, rgba(96, 165, 250, 0.1), transparent 70%),
    var(--bg);
}
.card__brand { display: flex; align-items: center; gap: 14px; color: var(--ink); font-size: 30px; font-weight: 700; letter-spacing: -0.02em; }
.card__title { margin-top: 44px; color: var(--ink); font-size: 56px; font-weight: 750; line-height: 1.14; letter-spacing: -0.03em; text-wrap: balance; }
.card__title span { display: block; color: var(--accent); }
.card__line { margin-top: 30px; color: var(--text); font-size: 24px; line-height: 1.45; text-wrap: balance; }
.card__site { margin-top: 44px; color: var(--muted); font-size: 21px; font-weight: 600; letter-spacing: 0.02em; }
.card__figure { display: grid; place-items: center; }
.orbit-stage { --size: 430px; }
/* Ảnh tĩnh: dừng mọi chuyển động và đặt hành tinh ở góc cố định. */
.sat, .sat-chip, .orbit-corona, .orbit-flare, .starfield i { animation: none !important; }
.sat { transform: rotateZ(var(--static-a)); }
.sat-chip { transform: rotateZ(calc(-1 * var(--static-a))); }
.sat-pos { --pw: calc(44px * var(--ps)); }
.sat-key { font-size: calc(0.42 * 44px * var(--ps)); }
</style>
<body>
  <div>
    <div class="card__brand">${mark(46)}${esc(site.name)}</div>
    <h1 class="card__title">${esc(hero.title)}<span>${esc(hero.accent)}</span></h1>
    <p class="card__line">${esc(L.pages.home.seo.social)}</p>
    <p class="card__site">${esc(new URL(site.url).hostname)}</p>
  </div>
  <div class="card__figure">${orbitStage(hero.figure)}</div>
</body>
</html>`;
};

try {
  for (const L of [vi, en]) {
    const { code } = L.locale;
    const input = join(temporary, `${code}.html`);
    writeFileSync(input, card(L));
    const output = join(root, 'assets', 'images', `og-binean-${code}.png`);
    execFileSync(
      chrome,
      [
        '--headless=new', '--no-sandbox', '--disable-gpu', '--hide-scrollbars',
        '--disable-background-networking', '--disable-component-update',
        '--disable-sync', '--disable-extensions', '--no-first-run',
        '--no-default-browser-check', '--disable-dev-shm-usage',
        '--allow-file-access-from-files',
        `--user-data-dir=${join(temporary, `profile-${code}`)}`,
        '--window-size=1200,630', '--force-device-scale-factor=1',
        '--virtual-time-budget=3000', `--screenshot=${output}`, pathToFileURL(input).href,
      ],
      { stdio: 'pipe', timeout: 60000 },
    );
    console.log(`✓ ${output}`);
  }
} finally {
  rmSync(temporary, { recursive: true, force: true });
}
