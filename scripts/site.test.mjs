import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { after, before, test } from 'node:test';
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import en from '../content/en.mjs';
import { hiddenRoutes, site } from '../content/shared.mjs';
import vi from '../content/vi.mjs';
import { scanDirectoryForBlockedTerms } from './check-public-safety.mjs';
import { stagePublic } from './stage-public.mjs';

const temporary = mkdtempSync(join(tmpdir(), 'benova-site-'));
const guardTemporary = mkdtempSync(join(tmpdir(), 'benova-guard-'));
const guardScript = fileURLToPath(new URL('./check-public-safety.mjs', import.meta.url));
const output = join(temporary, 'public');
const routes = ['', 'ordo/', 'luna/']
  .flatMap((slug) => [slug, `en/${slug}`]);
const retiredRoutes = ['nexus/', 'orbit/', 'insurance/', 'eva/', 'echelon/', 'nova/']
  .flatMap((slug) => [slug, `en/${slug}`]);
const origin = 'https://binean.com/';
const html = new Map();
const fileFor = (pathname) => join(output, ...decodeURIComponent(pathname).split('/').filter(Boolean));
const read = (path) => readFileSync(join(output, path), 'utf8');
const everyPage = () => [...html, ['404.html', read('404.html')]];
const languageOf = (route) => (route.startsWith('en/') ? 'en' : 'vi');
const slugOf = (route) => route.replace(/^en\//, '');
const unescapeHtml = (value) => value
  .replaceAll('&quot;', '"')
  .replaceAll('&lt;', '<')
  .replaceAll('&gt;', '>')
  .replaceAll('&amp;', '&');
/* Sections are never nested, so the first closing tag ends the section. */
const sectionOf = (text, id) =>
  text.match(new RegExp(`<section\\b[^>]*\\sid="${id}"[^>]*>[\\s\\S]*?</section>`))?.[0] ?? '';

before(() => {
  stagePublic(output);
  for (const route of routes) {
    html.set(route, readFileSync(join(fileFor(route), 'index.html'), 'utf8'));
  }
});
after(() => {
  rmSync(temporary, { recursive: true, force: true });
  rmSync(guardTemporary, { recursive: true, force: true });
});

test('the deploy artifact contains all 6 complete pages with matching language metadata', () => {
  for (const [route, text] of html) {
    const language = languageOf(route);
    assert.match(text, new RegExp(`<html lang="${language}"`), route);
    assert.match(text, /<\/html>\s*$/, route);
    assert.equal((text.match(/<h1\b/g) || []).length, 1, route);
    assert.match(text, /<title>[^<]+<\/title>/, route);
    const description = text.match(/<meta name="description" content="([^"]+)">/);
    assert.ok(description, route);
    const { length } = unescapeHtml(description[1]);
    assert.ok(length <= 155, `${route}: description has ${length} characters`);
    assert.ok(text.includes(`<link rel="canonical" href="${origin}${route}">`), route);
    for (const [code, prefix] of [['vi', ''], ['en', 'en/'], ['x-default', '']]) {
      const alternate = `<link rel="alternate" hreflang="${code}" href="${origin}${prefix}${slugOf(route)}">`;
      assert.ok(text.includes(alternate), `${route}: ${code}`);
    }
    for (const property of ['og:title', 'og:description']) {
      assert.match(text, new RegExp(`<meta property="${property}" content="[^"]+">`), route);
    }
    assert.ok(text.includes(`<meta property="og:url" content="${origin}${route}">`), route);
    const image = `assets/images/og-binean-${language}.png`;
    assert.ok(text.includes(`<meta property="og:image" content="${origin}${image}">`), route);
    assert.ok(existsSync(join(output, image)), image);
    assert.doesNotMatch(text, /\bundefined\b|\[object Object\]/, route);
  }
  assert.ok(existsSync(join(output, '404.html')));
});

test('each page has its sections and no duplicate IDs', () => {
  const sections = {
    '': ['projects', 'principles', 'model', 'status', 'contact'],
    'ordo/': ['why', 'members', 'how', 'example', 'status', 'stack', 'faq', 'contact'],
    'luna/': ['problem', 'demo', 'start', 'stack', 'faq', 'contact'],
  };
  for (const [route, text] of html) {
    const ids = [...text.matchAll(/\sid="([^"]+)"/g)].map(([, id]) => id);
    assert.equal(new Set(ids).size, ids.length, `${route}: duplicate ID`);
    for (const id of sections[slugOf(route)]) {
      assert.ok(sectionOf(text, id), `${route}: missing section ${id}`);
    }
  }
});

test('every local link, asset and fragment resolves inside the staged artifact', () => {
  for (const [route, text] of everyPage()) {
    const references = [...text.matchAll(/\s(href|src|srcset)="([^"]*)"/g)]
      .flatMap(([, name, value]) => (name === 'srcset'
        ? value.split(',').map((candidate) => candidate.trim().split(/\s+/)[0])
        : [value]));
    const images = text.matchAll(/<meta (?:property="og:image"|name="twitter:image") content="([^"]*)">/g);
    references.push(...[...images].map(([, url]) => url));
    for (const reference of references) {
      const address = unescapeHtml(reference);
      const context = `${route || '/'} -> ${address}`;
      /* Anything without a scheme or a leading # must start at the site root. */
      if (!/^(?:#|[a-z][a-z0-9+.-]*:)/i.test(address)) {
        assert.match(address, /^\/(?!\/)/, `${context}: not root-relative`);
      }
      const url = new URL(address, `${origin}${route}`);
      if (url.origin !== new URL(origin).origin) continue;
      let target = fileFor(url.pathname);
      assert.ok(existsSync(target), context);
      if (statSync(target).isDirectory()) target = join(target, 'index.html');
      assert.ok(existsSync(target), context);
      if (url.hash && extname(target) === '.html') {
        const contents = readFileSync(target, 'utf8');
        assert.match(contents, new RegExp(`\\sid="${decodeURIComponent(url.hash.slice(1))}"`), context);
      }
    }
  }
});

test('all sitemap URLs exist in the artifact and the sitemap lists exactly the 6 pages', () => {
  const locations = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url);
  for (const location of locations) {
    assert.ok(existsSync(join(fileFor(new URL(location).pathname), 'index.html')), location);
  }
  assert.deepEqual([...locations].sort(), routes.map((route) => `${origin}${route}`).sort());
});

test('styles and scripts use content versions to prevent stale assets after deployment', () => {
  for (const [route, text] of everyPage()) {
    const assets = [...text.matchAll(/(?:href|src)="([^"]+\.(?:css|js)(?:\?[^"]*)?)"/g)];
    const paths = [];
    for (const [, attribute] of assets) {
      const url = new URL(attribute, `${origin}${route}`);
      if (url.origin !== new URL(origin).origin) continue;
      const hash = createHash('sha256').update(readFileSync(fileFor(url.pathname))).digest('hex').slice(0, 12);
      assert.equal(url.searchParams.get('v'), hash, `${route}: ${attribute}`);
      paths.push(url.pathname);
    }
    const expected = ['/assets/css/fonts.css', '/assets/css/style.css'];
    if (route !== '404.html') expected.push('/assets/js/main.js');
    assert.deepEqual(paths, expected, route);
  }
});

test('retired routes are absent from the artifact, the sitemap and all links', () => {
  const sitemap = read('sitemap.xml');
  for (const route of retiredRoutes) {
    assert.equal(existsSync(fileFor(route)), false, route);
    assert.ok(!sitemap.includes(`${origin}${route}`), `sitemap lists ${route}`);
  }
  for (const [page, text] of everyPage()) {
    for (const [, href] of text.matchAll(/\shref="([^"]*)"/g)) {
      const url = new URL(unescapeHtml(href), `${origin}${page}`);
      if (url.origin !== new URL(origin).origin) continue;
      const path = `${url.pathname.slice(1).replace(/\/$/, '')}/`;
      assert.ok(!retiredRoutes.some((route) => path.startsWith(route)), `${page || '/'} -> ${href}`);
    }
  }
});

test('the hidden NOVA page keeps its content in both languages so it can be restored', () => {
  assert.ok(Object.hasOwn(hiddenRoutes, 'nova'));
  for (const [code, content] of [['vi', vi], ['en', en]]) {
    assert.ok(content.pages.nova?.blocks.length > 0, `${code}: missing pages.nova`);
  }
});

test('JSON-LD parses on every page and has the expected types', () => {
  for (const [route, text] of html) {
    const scripts = [...text.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
    assert.equal(scripts.length, 1, route);
    const data = JSON.parse(scripts[0][1]);
    assert.equal(data['@context'], 'https://schema.org', route);
    const types = data['@graph'].map((node) => node['@type']);
    const expected = slugOf(route) === '' ? ['Organization', 'WebSite', 'WebPage'] : ['WebPage'];
    assert.deepEqual(types, expected, route);
    const webPage = data['@graph'].at(-1);
    assert.equal(webPage.url, `${origin}${route}`, route);
    assert.equal(webPage.inLanguage, languageOf(route), route);
  }
});

test('public copy uses only published names', () => {
  /* Every all-caps word a visitor or crawler can read must be listed here. */
  const names = ['AIRA', 'BASE', 'ENGINE', 'LUNA', 'NOVA', 'ORDO', 'SPINE'];
  const plainTerms = ['API', 'XML'];
  const allowed = new Set([...names, ...plainTerms]);
  for (const [route, text] of everyPage()) {
    const copy = text
      .replace(/<(script|style)\b[\s\S]*?<\/\1>|<!--[\s\S]*?-->/g, ' ')
      .replace(/<[^>]+>/g, (tag) => {
        const attributes = tag.matchAll(/\s(?:alt|aria-label|title|content)="([^"]*)"/g);
        return ` ${[...attributes].map(([, value]) => value).join(' ')} `;
      });
    const unknown = (copy.match(/\b[A-Z]{3,}\b/g) || []).filter((word) => !allowed.has(word));
    assert.deepEqual([...new Set(unknown)], [], route || '/');
  }

  /* Former names must not survive anywhere in a deployed text file. */
  const binary = /\.(?:png|jpe?g|gif|webp|avif|ico|woff2?|ttf|otf|eot|pdf|zip|gz)$/i;
  const walk = (directory) => readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) return walk(path);
    return binary.test(entry.name) ? [] : [path];
  });
  for (const file of walk(output)) {
    assert.doesNotMatch(readFileSync(file, 'utf8'), /benova|\b(?:echelon|eva)\b/i, file);
  }
});

test('the home page states that nothing is released yet and that images are design previews', () => {
  for (const [route, content] of [['', vi], ['en/', en]]) {
    const { blocks } = content.pages.home;
    const { note } = blocks.find((block) => block.type === 'status');
    const { disclaimer } = blocks.find((block) => block.type === 'products');
    assert.ok(note && disclaimer, route);
    const text = html.get(route);
    assert.ok(unescapeHtml(sectionOf(text, 'status')).includes(note), `${route}: release note`);
    assert.ok(unescapeHtml(sectionOf(text, 'projects')).includes(disclaimer), `${route}: disclaimer`);
  }
});

test('the ORDO page says it is in development and that its images are design previews', () => {
  for (const [route, content] of [['ordo/', vi], ['en/ordo/', en]]) {
    const { blocks } = content.pages.ordo;
    const { note } = blocks.find((block) => block.type === 'hero');
    const { disclaimer } = blocks.find((block) => block.type === 'rows');
    assert.ok(note && disclaimer, route);
    const text = unescapeHtml(html.get(route));
    assert.ok(text.includes(note), `${route}: development note`);
    assert.ok(unescapeHtml(sectionOf(html.get(route), 'how')).includes(disclaimer), `${route}: disclaimer`);
  }
});

test('every product screenshot is framed and carries the design preview label', () => {
  const screenshots = (text) => (text.match(/<img\b[^>]*\ssrc="\/assets\/images\/product\//g) || []).length;
  for (const [route, text] of html) {
    const label = { vi, en }[languageOf(route)].ui.preview;
    const figures = [...text.matchAll(/<figure class="shot[ "][\s\S]*?<\/figure>/g)].map(([figure]) => figure);
    if (['', 'ordo/'].includes(slugOf(route))) assert.ok(figures.length > 0, `${route}: no screenshots`);
    for (const figure of figures) {
      assert.ok(unescapeHtml(figure).includes(`<b>${label}</b>`), `${route}: unlabelled screenshot`);
    }
    assert.equal(screenshots(figures.join('')), screenshots(text), `${route}: unframed screenshot`);
  }
});

test('every page offers contact by email, with plain English subjects on English pages', () => {
  const mailtos = (text) => [...text.matchAll(/href="(mailto:[^"]*)"/g)]
    .map(([, href]) => new URL(unescapeHtml(href)));
  for (const [route, text] of html) {
    const contact = mailtos(sectionOf(text, 'contact'));
    assert.ok(contact.some((url) => url.pathname === site.email), `${route}: no contact email`);
    if (languageOf(route) !== 'en') continue;
    const subjects = mailtos(text).map((url) => url.searchParams.get('subject')).filter(Boolean);
    assert.ok(subjects.length > 0, `${route}: no email subject`);
    for (const subject of subjects) {
      /* Combining marks and the letter d with stroke reveal Vietnamese text. */
      assert.doesNotMatch(subject.normalize('NFD'), /[\u0300-\u036f\u0110\u0111]/, `${route}: ${subject}`);
    }
  }
});

test('dark and light themes follow the saved choice or the system setting', () => {
  const css = read(join('assets', 'css', 'style.css'));
  const chosen = css.match(/:root\[data-theme='dark'\]\s*\{([^}]*)\}/);
  const system = css.match(
    /@media \(prefers-color-scheme: dark\)\s*\{\s*:root:not\(\[data-theme='light'\]\)\s*\{([^}]*)\}/
  );
  assert.ok(chosen && system);
  const tokens = (block) => [...block.matchAll(/(--[\w-]+):\s*([^;]+);/g)]
    .map(([, name, value]) => `${name}: ${value.trim()}`);
  assert.ok(tokens(chosen[1]).length > 0);
  assert.deepEqual(tokens(system[1]), tokens(chosen[1]));

  for (const [route, text] of html) {
    const script = text.slice(0, text.indexOf('</head>')).match(/<script>([\s\S]*?)<\/script>/);
    assert.ok(script, `${route}: no inline head script`);
    assert.ok(script[1].includes("localStorage.getItem('binean-theme')"), route);
    assert.ok(script[1].includes("setAttribute('data-theme'"), route);
  }
});

test('the deploy artifact contains no blocked vendor or copyright-risk terms', () => {
  const findings = scanDirectoryForBlockedTerms(output);
  assert.deepEqual(
    findings,
    [],
    findings.map(({ file, line, label }) => `${file}:${line} ${label}`).join('\n')
  );
});

test('source, internal documentation and release tooling are not deployed', () => {
  for (const entry of ['content', 'scripts', 'docs', '.github', 'package.json', 'README.md']) {
    assert.equal(existsSync(join(output, entry)), false, entry);
  }
  assert.throws(() => stagePublic(output), /must be empty/);
});

/* Guard CLI tests run the script in a child process so each case can point
   BENOVA_SAFETY_SHARED_TERMS_FILE at an isolated temp file with fake terms.
   CI=1 keeps findings from echoing matched text. */
const guardFile = (name, contents) => {
  const path = join(guardTemporary, name);
  writeFileSync(path, contents);
  return path;
};

const runGuard = (args, sharedTermsFile = join(guardTemporary, 'absent-terms.txt')) => {
  const result = spawnSync(process.execPath, [guardScript, ...args], {
    encoding: 'utf8',
    env: {
      ...process.env,
      CI: '1',
      BENOVA_SAFETY_EXTRA_TERMS: '',
      BENOVA_SAFETY_SHARED_TERMS_FILE: sharedTermsFile,
    },
  });
  assert.equal(result.error, undefined, String(result.error));
  return result;
};

test('publish-safety blocks literal terms from the shared terms file', () => {
  const terms = guardFile('literal-terms.txt', '# ghi chú\n\n!zzfake-explicit\nzzfake-default\n');
  const message = guardFile('literal-message.txt', 'zzfake-explicit\nzzfake-default\n');
  const result = runGuard(['--message', message], terms);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /literal-message\.txt:1/);
  assert.match(result.stderr, /literal-message\.txt:2/);
  assert.match(result.stderr, /2 vị trí/);
  assert.doesNotMatch(result.stderr, /zzfake-/);
});

test('publish-safety blocks shared regex terms with the i flag', () => {
  const terms = guardFile('regex-terms.txt', '/zzfake-regex/i\n');
  const message = guardFile('regex-message.txt', 'ZZFAKE-REGEX\n');
  const result = runGuard(['--message', message], terms);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /regex-message\.txt:1/);
  assert.doesNotMatch(result.stderr, /ZZFAKE-REGEX|zzfake-regex/);
});

test('a review shared term warns normally and fails under --strict', () => {
  const terms = guardFile('review-terms.txt', '?zzfake-review\n');
  const message = guardFile('review-message.txt', 'zzfake-review\n');
  const relaxed = runGuard(['--message', message], terms);
  assert.equal(relaxed.status, 0);
  assert.match(relaxed.stdout, /⚠ 1 cảnh báo nhóm review/);
  assert.doesNotMatch(relaxed.stdout, /zzfake-review/);
  const strict = runGuard(['--message', message, '--strict'], terms);
  assert.equal(strict.status, 1);
  assert.match(strict.stderr, /review-message\.txt:1/);
  assert.match(strict.stderr, /--strict/);
  assert.doesNotMatch(strict.stderr, /zzfake-review/);
});

test('an invalid shared regex fails with the line number and no pattern echo', () => {
  const terms = guardFile('invalid-terms.txt', '/(/i\n');
  const message = guardFile('invalid-message.txt', 'nothing to scan\n');
  const result = runGuard(['--message', message], terms);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /dòng 1/);
  assert.ok(!result.stderr.includes('/(/i'), result.stderr);
});

test('a missing shared terms file is ignored', () => {
  const message = guardFile('missing-message.txt', 'zzfake-term\n');
  const result = runGuard(['--message', message], join(guardTemporary, 'absent-terms.txt'));
  assert.equal(result.status, 0);
  assert.match(result.stdout, /Publish-safety: sạch/);
});

test('comments and blank lines in the shared terms file are ignored', () => {
  const terms = guardFile('comment-terms.txt', '# zzfake-comment\n\n   \nzzfake-term\n');
  const commentMessage = guardFile('comment-message.txt', '# zzfake-comment\n');
  const clean = runGuard(['--message', commentMessage], terms);
  assert.equal(clean.status, 0, clean.stderr);
  const termMessage = guardFile('comment-term-message.txt', 'zzfake-term\n');
  const blocked = runGuard(['--message', termMessage], terms);
  assert.equal(blocked.status, 1);
  assert.match(blocked.stderr, /comment-term-message\.txt:1/);
});
