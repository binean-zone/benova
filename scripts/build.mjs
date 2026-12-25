/**
 * Bộ sinh trang tĩnh của binean.com.
 *
 * Đọc `content/vi.mjs` và `content/en.mjs` rồi sinh HTML hoàn chỉnh cho ba
 * trang ở mỗi ngôn ngữ, trang 404 và sitemap. Không có framework phía trình
 * duyệt và không tải dữ liệu lúc chạy: crawler đọc được ngay, trang vẫn đủ nội
 * dung khi tắt JavaScript.
 *
 *   node scripts/build.mjs
 *
 * Mỗi trang là một danh sách khối; mỗi khối có một hàm dựng trong `BLOCKS`.
 * Thêm một kiểu khối mới thì thêm hàm ở đây và style trong `style.css`.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

import vi from '../content/vi.mjs';
import en from '../content/en.mjs';
import { crops, families, routes, shots, site } from '../content/shared.mjs';
import { icon, mark, orbitStage } from './figures.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

/** Bản đầu tiên là ngôn ngữ mặc định, nằm ở gốc site. */
const locales = [vi, en];
const pageNames = Object.keys(routes);

/** Màu thanh trình duyệt theo theme; khớp `--bg` trong style.css. */
const THEME_COLORS = { light: '#ffffff', dark: '#0a121e' };
const THEME_KEY = 'binean-theme';

const esc = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

const list = (items, render) => items.map(render).join('\n');

/* CSS và JavaScript mang phiên bản theo nội dung, để trình duyệt hoặc CDN không
   dùng tài nguyên cũ với HTML mới sau khi deploy. */
const assetVersions = new Map();
const versioned = (path) => {
  if (!assetVersions.has(path)) {
    const hash = createHash('sha256').update(readFileSync(join(root, path))).digest('hex');
    assetVersions.set(path, hash.slice(0, 12));
  }
  return `/${path}?v=${assetVersions.get(path)}`;
};

/* --------------------------------------------------------- đường dẫn --- */

const pagePath = (L, page) => `/${L.locale.path}${routes[page]}`;
const pageUrl = (L, page) => new URL(pagePath(L, page).slice(1), site.url).href;

/** Đổi `to` trong nội dung thành href: `nova`, `home#status` hoặc `#contact`. */
const resolve = (ctx, to) => {
  if (to.startsWith('#')) return to;
  const [page, hash] = to.split('#');
  if (!(page in routes)) throw new Error(`Liên kết tới trang không có: "${to}"`);
  if (page === ctx.page && hash) return `#${hash}`;
  return pagePath(ctx.L, page) + (hash ? `#${hash}` : '');
};

const mailto = ({ subject, body }) => {
  const query = [`subject=${encodeURIComponent(subject)}`];
  if (body) query.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${site.email}?${query.join('&')}`;
};

/* -------------------------------------------------------------- head --- */

/** Script đầu trang: đặt theme đã chọn trước khi vẽ để màu không nhấp nháy. */
const themeScript = `  <script>
    (function () {
      var root = document.documentElement;
      root.classList.add('js');
      try {
        var theme = localStorage.getItem('${THEME_KEY}');
        if (theme !== 'light' && theme !== 'dark') return;
        root.setAttribute('data-theme', theme);
        var color = theme === 'light' ? '${THEME_COLORS.light}' : '${THEME_COLORS.dark}';
        var metas = document.querySelectorAll('meta[name="theme-color"]');
        for (var i = 0; i < metas.length; i++) metas[i].setAttribute('content', color);
      } catch (e) {}
    })();
  </script>`;

const head = (ctx) => {
  const { L, page } = ctx;
  const { seo } = L.pages[page];
  const canonical = pageUrl(L, page);
  const ogImage = new URL(`assets/images/og-binean-${L.locale.code}.png`, site.url).href;
  const websiteId = `${site.url}#website`;
  const organizationId = `${site.url}#organization`;

  const webPage = {
    '@type': 'WebPage',
    '@id': `${canonical}#webpage`,
    url: canonical,
    name: seo.title,
    description: seo.description,
    inLanguage: L.locale.code,
    isPartOf: { '@id': websiteId },
    about: { '@id': organizationId },
  };
  const graph =
    page === 'home'
      ? [
          {
            '@type': 'Organization',
            '@id': organizationId,
            name: site.name,
            url: site.url,
            logo: new URL('assets/images/binean-512.png', site.url).href,
          },
          {
            '@type': 'WebSite',
            '@id': websiteId,
            url: site.url,
            name: site.name,
            publisher: { '@id': organizationId },
            inLanguage: locales.map((l) => l.locale.code),
          },
          webPage,
        ]
      : [webPage];
  const jsonLd = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll('<', '\\u003c');

  const fonts = L.locale.code === 'vi' ? ['inter-latin', 'inter-vietnamese'] : ['inter-latin'];

  return `  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(seo.title)}</title>
  <meta name="description" content="${esc(seo.description)}">
  <meta name="color-scheme" content="light dark">
  <meta name="theme-color" media="(prefers-color-scheme: light)" content="${THEME_COLORS.light}">
  <meta name="theme-color" media="(prefers-color-scheme: dark)" content="${THEME_COLORS.dark}">
  <link rel="canonical" href="${esc(canonical)}">
${list(locales, (l) => `  <link rel="alternate" hreflang="${l.locale.code}" href="${esc(pageUrl(l, page))}">`)}
  <link rel="alternate" hreflang="x-default" href="${esc(pageUrl(locales[0], page))}">

  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${esc(site.name)}">
  <meta property="og:title" content="${esc(seo.title)}">
  <meta property="og:description" content="${esc(seo.description)}">
  <meta property="og:url" content="${esc(canonical)}">
  <meta property="og:image" content="${esc(ogImage)}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${esc(`${site.name}: ${L.pages.home.blocks[0].title} ${L.pages.home.blocks[0].accent}`)}">
  <meta property="og:locale" content="${L.locale.og}">
${list(locales.filter((l) => l !== L), (l) => `  <meta property="og:locale:alternate" content="${l.locale.og}">`)}
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(seo.title)}">
  <meta name="twitter:description" content="${esc(seo.description)}">
  <meta name="twitter:image" content="${esc(ogImage)}">

  <link rel="icon" href="/assets/images/favicon.ico" sizes="32x32">
  <link rel="icon" href="/assets/images/binean.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="/assets/images/apple-touch-icon.png">
${list(fonts, (file) => `  <link rel="preload" as="font" type="font/woff2" href="/assets/fonts/${file}.woff2" crossorigin>`)}
  <link rel="stylesheet" href="${versioned('assets/css/fonts.css')}">
  <link rel="stylesheet" href="${versioned('assets/css/style.css')}">
  <script type="application/ld+json">${jsonLd}</script>
${themeScript}`;
};

/* ------------------------------------------------------------ header --- */

const brand = (ctx) =>
  `<a class="brand" href="${pagePath(ctx.L, 'home')}" aria-label="${esc(ctx.L.ui.homeLink)}">${mark(30)}<span class="brand__name">${esc(site.name)}</span></a>`;

const languageSwitch = (ctx) =>
  `<div class="lang" role="group" aria-label="${esc(ctx.L.ui.language)}">
${list(locales, (l) => `            <a href="${pagePath(l, ctx.page)}" lang="${l.locale.code}" hreflang="${l.locale.code}" title="${esc(l.locale.label)}"${l === ctx.L ? ' aria-current="true"' : ''}>${l.locale.short}</a>`)}
          </div>`;

const header = (ctx) => {
  const { L, page } = ctx;
  return `  <a class="skip" href="#main">${esc(L.ui.skip)}</a>
  <header class="hdr" id="site-header">
    <div class="wrap hdr__in">
      ${brand(ctx)}
      <button class="hdr__toggle" id="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="${esc(L.ui.openMenu)}" data-label-open="${esc(L.ui.openMenu)}" data-label-close="${esc(L.ui.closeMenu)}">
        <span class="hdr__toggle-open">${icon('menu', 22)}</span><span class="hdr__toggle-close">${icon('close', 22)}</span>
      </button>
      <nav class="nav" id="site-nav" aria-label="${esc(L.ui.mainNav)}">
        <ul class="nav__list">
${list(L.nav, (item) => {
  const current = !item.to.includes('#') && item.to === page;
  return `          <li><a href="${esc(resolve(ctx, item.to))}"${current ? ' aria-current="page"' : ''}>${esc(item.label)}</a></li>`;
})}
        </ul>
        <div class="nav__tools">
          ${languageSwitch(ctx)}
          <button class="iconbtn" id="theme-toggle" type="button" aria-label="${esc(L.ui.theme)}" title="${esc(L.ui.theme)}">
            <span class="theme-light">${icon('moon', 18)}</span><span class="theme-dark">${icon('sun', 18)}</span>
          </button>
          <a class="btn btn--primary btn--sm" href="#contact">${esc(L.ui.contact)}</a>
        </div>
      </nav>
    </div>
  </header>`;
};

/* --------------------------------------------------------- thành phần --- */

const fam = (key, mark) => `<span class="fam fam--${key.toLowerCase()}" aria-hidden="true">${mark || key}</span>`;

/** Nhãn nhóm của một thẻ; `name` thay tên nhóm khi dự án có tên riêng ở vị trí đó. */
const famLabel = (item) =>
  `<p class="feat__fam">${fam(item.key)}<span>${esc(item.name || families[item.key].name)}</span></p>`;

const chips = (items) => `<ul class="chips">${items.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>`;

const sectionHead = (b) => `<header class="sec__head">
        ${b.eyebrow ? `<p class="eyebrow">${esc(b.eyebrow)}</p>` : ''}
        <h2>${esc(b.title)}</h2>
        ${b.lead ? `<p class="lead">${esc(b.lead)}</p>` : ''}
      </header>`;

const section = (b, inner, modifier = '') =>
  `    <section class="sec${b.tone === 'alt' ? ' sec--alt' : ''}${modifier ? ` ${modifier}` : ''}"${b.id ? ` id="${esc(b.id)}"` : ''}>
      <div class="wrap">
      ${inner}
      </div>
    </section>`;

const moreLink = (ctx, link, cls = 'more') =>
  `<a class="${cls}" href="${esc(resolve(ctx, link.to))}">${esc(link.label)}${icon('arrow', 18)}</a>`;

const stateTag = (text, tone = 'progress') => `<p class="tag tag--${tone}">${esc(text)}</p>`;

/** Tên dự án kèm dòng mô tả ngắn ngay dưới tên. */
const projectName = (item) =>
  `<h3>${esc(item.name)}</h3>${item.kicker ? `\n          <p class="kicker">${esc(item.kicker)}</p>` : ''}`;

/** Ảnh bản thiết kế trong khung trình duyệt, bấm để mở cỡ lớn. */
const shotFigure = (ctx, s, sizes) => {
  const meta = shots[s.shot];
  if (!meta) throw new Error(`Không có ảnh "${s.shot}"`);
  const base = `/assets/images/product/${meta.file}`;
  const img = `<img src="${base}-1080.webp" srcset="${base}-1080.webp 1080w, ${base}-2160.webp 2160w" sizes="${sizes}" width="${meta.width}" height="${meta.height}" alt="${esc(s.alt)}" loading="lazy" decoding="async">`;
  const picture = meta.phone
    ? `<picture>
              <source media="(max-width: 640px)" srcset="/assets/images/product/${meta.phone.file}-780.webp" width="${meta.phone.width}" height="${meta.phone.height}">
              ${img}
            </picture>`
    : img;
  const caption = s.title
    ? `<strong>${esc(s.title)}</strong><span>${esc(s.caption)}</span>`
    : `<span>${esc(s.caption)}</span>`;
  return `<figure class="shot${meta.phone ? ' shot--phone' : ''}">
          <a class="shot__frame" href="${base}-2160.webp">
            <span class="shot__bar" aria-hidden="true"><i></i><i></i><i></i><b>${esc(ctx.L.ui.preview)}</b></span>
            ${picture}
          </a>
          <figcaption>${caption}</figcaption>
        </figure>`;
};

/** Mảnh giao diện phóng to: một khoảnh khắc cụ thể, chữ đọc được. */
const cropFigure = (ctx, s) => {
  const meta = crops[s.crop];
  if (!meta) throw new Error(`Không có mảnh giao diện "${s.crop}"`);
  const base = `/assets/images/product/${meta.file}`;
  return `<figure class="shot shot--crop">
          <a class="shot__frame" href="${base}-1600.webp">
            <span class="shot__bar" aria-hidden="true"><b>${esc(ctx.L.ui.preview)}</b></span>
            <img src="${base}-800.webp" srcset="${base}-800.webp 800w, ${base}-1600.webp 1600w" sizes="(min-width: 1200px) 640px, (min-width: 900px) 55vw, 94vw" width="${meta.width}" height="${meta.height}" alt="${esc(s.alt)}" loading="lazy" decoding="async">
          </a>
        </figure>`;
};

/** Chỗ dành cho phần chưa có: nói rõ sẽ bổ sung gì, không để trống. */
const plannedBox = (ctx, text) => `<aside class="planned">
          <p class="planned__label">${esc(ctx.L.ui.planned)}</p>
          <p>${esc(text)}</p>
        </aside>`;

const plannedList = (ctx, items) =>
  items && items.length
    ? `<div class="planneds">
${list(items, (text) => `        ${plannedBox(ctx, text)}`)}
      </div>`
    : '';

/** Một thành phần trong sơ đồ stack: tên, vai trò, mô tả và trạng thái. */
const band = (item, extra = '') =>
  `<div class="band${item.here ? ' band--here' : ''}${extra}">
            <p class="band__name"><strong>${esc(item.name)}</strong><span>${esc(item.role)}</span></p>
            <p class="band__desc">${esc(item.desc)}</p>
            ${item.state ? stateTag(item.state, item.tone) : ''}
          </div>`;

/** Nhãn cho biết loại thành viên nào làm bước này: con người, AI hay máy. */
const whoTags = (item) =>
  (item.by || [])
    .map((m) => `<span class="who who--${esc(m.actor)}">${icon(m.actor, 16)}<span>${esc(m.who)}</span></span>`)
    .join('');

/** Lưới ảnh bản thiết kế, hai ảnh một hàng trên màn rộng. */
const shotGrid = (ctx, items) => `<div class="shots">
${list(items, (s) => `        ${shotFigure(ctx, s, '(min-width: 1200px) 548px, (min-width: 800px) 46vw, 94vw')}`)}
        </div>`;

/* ------------------------------------------------------------ hình vẽ --- */

const layerBox = (key, role, items, name, mark) =>
  `<div class="layer layer--${key.toLowerCase()}">
              ${fam(key, mark)}
              <div class="layer__text"><strong>${esc(name || families[key].name)}</strong><span>${esc(role)}</span></div>
              ${items ? chips(items) : ''}
            </div>`;

/** Sơ đồ các lớp của NOVA, dựng bằng HTML để chữ co giãn tốt trên điện thoại. */
const layersFigure = (f) => `<figure class="layers" aria-label="${esc(f.label)}">
          <div class="layers__grid">
            <p class="actor">${icon('person', 18)}<span>${esc(f.people)}</span></p>
            <p class="actor actor--agent">${icon('agent', 18)}<span>${esc(f.agents)}</span></p>
            <div class="layers__stack">
${list(f.rows, (row) => `            ${layerBox(row.key, row.role, row.chips)}`)}
            </div>
            <div class="layers__side">
            ${layerBox(f.side.key, f.side.role, f.side.chips)}
            </div>
          </div>
        </figure>`;

/** Sơ đồ cách tiếp cận bảo hiểm: lõi hiện có, lớp kết nối và không gian mới. */
const bridgeFigure = (f) => `<figure class="bridge" aria-label="${esc(f.label)}">
          <div class="bridge__top">
            ${layerBox(f.top.key, f.top.role)}
            <div class="layer layer--ghost">
              <div class="layer__text"><strong>${esc(f.existing.title)}</strong><span>${esc(f.existing.note)}</span></div>
            </div>
          </div>
          <div class="bridge__link bridge__link--two" aria-hidden="true"></div>
          ${layerBox(f.link.key, f.link.role, null, f.link.name, f.link.mark)}
          <div class="bridge__link" aria-hidden="true"></div>
          <div class="layer layer--core">
            <div class="layer__text"><strong>${esc(f.core.title)}</strong><span>${esc(f.core.note)}</span></div>
            ${chips(f.core.chips)}
          </div>
        </figure>`;

const figure = (ctx, f) => {
  if (f.kind === 'orbit') return orbitStage(f);
  if (f.kind === 'layers') return layersFigure(f);
  if (f.kind === 'bridge') return bridgeFigure(f);
  if (f.kind === 'shot') return shotFigure(ctx, f, '(min-width: 1200px) 1120px, 94vw');
  throw new Error(`Không có hình "${f.kind}"`);
};

/* -------------------------------------------------------------- khối --- */

const BLOCKS = {
  hero: (ctx, b) => `    <section class="hero hero--${esc(b.figure.kind)}">
      <div class="wrap hero__in">
        <div class="hero__text">
          <div class="hero__meta">
            <p class="eyebrow">${esc(b.eyebrow)}</p>
            ${b.status ? stateTag(b.status.label, b.status.tone) : ''}
          </div>
          <h1>${esc(b.title)} <span class="hero__accent">${esc(b.accent)}</span></h1>
          <p class="hero__lead">${esc(b.lead)}</p>
          <div class="actions">
${list(b.actions, (action, i) => `            <a class="btn ${i === 0 ? 'btn--primary' : 'btn--ghost'}" href="${esc(resolve(ctx, action.to))}">${esc(action.label)}${i === 0 ? icon('arrow', 18) : ''}</a>`)}
          </div>
          ${b.note ? `<p class="hero__note">${esc(b.note)}</p>` : ''}
        </div>
        <div class="hero__figure">
        ${figure(ctx, b.figure)}
        </div>
      </div>
    </section>`,

  families: (ctx, b) =>
    section(
      b,
      `${sectionHead(b)}
      <ul class="fams">
${list(b.items, (item) => {
  const family = families[item.key];
  return `        <li class="famcard famcard--${item.key.toLowerCase()}">
          ${fam(item.key)}
          <h3><a href="${esc(resolve(ctx, `nova#${family.anchor}`))}">${esc(family.name)}</a></h3>
          <p class="famcard__role">${esc(item.role)}</p>
          <p>${esc(item.desc)}</p>
        </li>`;
})}
      </ul>
      <p class="sec__more">${moreLink(ctx, b.more)}</p>`
    ),

  features: (ctx, b) =>
    section(
      b,
      `${sectionHead(b)}
      <ul class="feats${b.items.length === 4 ? ' feats--pairs' : ''}${b.style === 'plain' ? ' feats--plain' : ''}">
${list(b.items, (item) => `        <li class="feat">
          ${item.key ? famLabel(item) : item.icon ? `<span class="feat__icon">${icon(item.icon, 22)}</span>` : ''}
          <h3>${esc(item.title)}</h3>
          <p>${esc(item.desc)}</p>
        </li>`)}
      </ul>`
    ),

  stack: (ctx, b) =>
    section(
      b,
      `${sectionHead(b)}
      <div class="stackfig">
        <div class="stackfig__main">
${list(b.layers, (item) => `          ${band(item)}`)}
          <div class="band band--base">
            <p class="band__label">${esc(b.base.role)}</p>
            <ul class="parts">
${list(b.base.parts, (part) => `              <li class="part">
                <h4>${esc(part.name)}</h4>
                <p class="part__role">${esc(part.role)}</p>
                <p>${esc(part.desc)}</p>
                ${part.state ? stateTag(part.state, part.tone) : ''}
              </li>`)}
            </ul>
          </div>
        </div>
        ${band(b.side, ' stackfig__side')}
      </div>
      ${b.note ? `<p class="product__note">${esc(b.note)}</p>` : ''}`
    ),

  rows: (ctx, b) =>
    section(
      b,
      `${sectionHead(b)}
      <ol class="rows">
${list(b.items, (item, i) => `        <li class="row">
          <div class="row__text">
            <p class="row__meta"><span class="row__num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>${whoTags(item)}</p>
            <h3>${esc(item.title)}</h3>
            <p>${esc(item.desc)}</p>
          </div>
          ${item.crop ? cropFigure(ctx, item) : plannedBox(ctx, item.planned)}
        </li>`)}
      </ol>
      ${b.outcome ? `<p class="outcome">${icon('check', 18)}<span>${esc(b.outcome)}</span></p>` : ''}
      ${b.disclaimer ? `<p class="product__note">${esc(b.disclaimer)}</p>` : ''}
      ${plannedList(ctx, b.planned)}`
    ),

  board: (ctx, b) =>
    section(
      b,
      `${sectionHead(b)}
      <div class="board">
${list(b.columns, (column) => `        <div class="board__col">
          ${stateTag(column.title, column.tone)}
          <ul class="ticks">
${list(column.items, (item) => `            <li>${esc(item)}</li>`)}
          </ul>
        </div>`)}
      </div>
      ${b.note ? `<p class="sec__note">${esc(b.note)}</p>` : ''}
      ${plannedList(ctx, b.planned)}`
    ),

  split: (ctx, b) => `    <section class="statement split"${b.id ? ` id="${esc(b.id)}"` : ''}>
      <div class="wrap">
        <p class="eyebrow">${esc(b.eyebrow)}</p>
        <h2>${esc(b.title)}</h2>
        ${b.text ? `<p>${esc(b.text)}</p>` : ''}
        <div class="split__cols">
${list(b.columns, (column) => `          <div class="split__col">
            <h3>${icon(column.icon, 20)}<span>${esc(column.title)}</span></h3>
            ${column.note ? `<p class="split__note">${esc(column.note)}</p>` : ''}
            ${column.desc ? `<p>${esc(column.desc)}</p>` : ''}
            ${column.items ? `<ul class="ticks">
${list(column.items, (item) => `              <li>${esc(item)}</li>`)}
            </ul>` : ''}
          </div>`)}
        </div>
      </div>
    </section>`,

  showcase: (ctx, b) => {
    const [primary, ...rest] = b.shots;
    return section(
      b,
      `${sectionHead(b)}
      <div class="product">
        <div class="product__intro">
          ${stateTag(b.product.tag)}
          ${projectName(b.product)}
          <p>${esc(b.product.desc)}</p>
          ${b.product.link ? `<p class="product__more">${moreLink(ctx, b.product.link)}</p>` : ''}
        </div>
        ${shotFigure(ctx, primary, '(min-width: 1200px) 1120px, 94vw')}
        ${rest.length ? shotGrid(ctx, rest) : ''}
        <p class="product__note">${esc(b.disclaimer)}</p>
      </div>
      <article class="appcard appcard--wide">
        <div class="appcard__text">
          ${stateTag(b.second.tag, 'demo')}
          ${projectName(b.second)}
          <p>${esc(b.second.desc)}</p>
        </div>
        <a class="btn btn--ghost" href="${esc(resolve(ctx, b.second.link.to))}">${esc(b.second.link.label)}${icon('arrow', 18)}</a>
      </article>`
    );
  },

  shots: (ctx, b) =>
    section(
      b,
      `${sectionHead(b)}
      ${shotGrid(ctx, b.shots)}
      <p class="product__note">${esc(b.disclaimer)}</p>`
    ),

  status: (ctx, b) =>
    section(
      b,
      `${sectionHead(b)}
      <ul class="status">
${list(b.rows, (row) => `        <li>
          <div class="status__text">
            <h3>${esc(row.name)}</h3>
            <p>${esc(row.desc)}</p>
          </div>
          ${stateTag(row.state, row.tone)}
        </li>`)}
      </ul>
      ${b.note ? `<p class="sec__note">${esc(b.note)}</p>` : ''}
      ${plannedList(ctx, b.planned)}`
    ),

  family: (ctx, b) => {
    const family = families[b.key];
    return `    <section class="sec family family--${b.key.toLowerCase()}${b.tone === 'alt' ? ' sec--alt' : ''}" id="${esc(b.id)}">
      <div class="wrap">
        <div class="family__in">
          <div class="family__text">
            <p class="family__kicker">${fam(b.key)}<span>${esc(b.role)}</span></p>
            <h2>${esc(family.name)}</h2>
            <p class="family__title">${esc(b.title)}</p>
            <p class="lead">${esc(b.lead)}</p>
            ${stateTag(b.state)}
          </div>
          <ul class="points">
${list(b.points, (point) => `            <li>
              <span class="points__mark">${icon('check', 16)}</span>
              <div><h3>${esc(point.title)}</h3><p>${esc(point.desc)}</p></div>
            </li>`)}
          </ul>
        </div>
        ${b.shot ? `<div class="family__shot">${shotFigure(ctx, b.shot, '(min-width: 1100px) 960px, 94vw')}</div>` : ''}
      </div>
    </section>`;
  },

  steps: (ctx, b) =>
    section(
      b,
      `${sectionHead(b)}
      <ol class="steps">
${list(b.items, (item, i) => `        <li>
          <span class="steps__num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
          ${item.by ? `<p class="steps__by">${whoTags(item)}</p>` : ''}
          <h3>${esc(item.title)}</h3>
          <p>${esc(item.desc)}</p>
        </li>`)}
      </ol>
      ${b.outcome ? `<p class="outcome">${icon('check', 18)}<span>${esc(b.outcome)}</span></p>` : ''}
      ${plannedList(ctx, b.planned)}`
    ),

  apps: (ctx, b) =>
    section(
      b,
      `${sectionHead(b)}
      <ul class="apps">
${list(b.items, (item, i) => `        <li class="appcard">
          <div class="appcard__text">
            ${stateTag(item.tag, i === 0 ? 'progress' : 'demo')}
            ${projectName(item)}
            <p>${esc(item.desc)}</p>
          </div>
          ${moreLink(ctx, item.link)}
        </li>`)}
      </ul>`
    ),

  faq: (ctx, b) =>
    section(
      b,
      `${sectionHead(b)}
      <div class="faq">
${list(b.items, (item) => `        <details>
          <summary><span>${esc(item.q)}</span>${icon('chevron', 20)}</summary>
          <p>${esc(item.a)}</p>
        </details>`)}
      </div>`,
      'sec--narrow'
    ),

  statement: (ctx, b) => `    <section class="statement">
      <div class="wrap">
        <p class="eyebrow">${esc(b.eyebrow)}</p>
        <h2>${esc(b.title)}</h2>
        <p>${esc(b.text)}</p>
      </div>
    </section>`,

  cta: (ctx, b) => `    <section class="sec cta" id="${esc(b.id)}">
      <div class="wrap">
        <div class="cta__card">
          <div class="cta__text">
            <h2>${esc(b.title)}</h2>
            <p class="lead">${esc(b.lead)}</p>
          </div>
          <div class="cta__actions">
            <a class="btn btn--primary" href="${esc(mailto(b.action))}">${icon('mail', 18)}${esc(b.action.label)}</a>
            <p class="cta__note">${esc(b.note)}</p>
          </div>
        </div>
      </div>
    </section>`,
};

/* ------------------------------------------------------------ footer --- */

const footer = (ctx) => {
  const { L } = ctx;
  const f = L.footer;
  return `  <footer class="ftr">
    <div class="wrap">
      <div class="ftr__top">
        <div class="ftr__brand">
          ${brand(ctx)}
          <p>${esc(f.blurb)}</p>
        </div>
        <nav class="ftr__nav" aria-label="${esc(L.ui.footerNav)}">
${list(f.columns, (column) => `          <div>
            <p class="ftr__title">${esc(column.title)}</p>
            <ul>
${list(column.links, (link) => `              <li><a href="${esc(resolve(ctx, link.to))}">${esc(link.label)}</a></li>`)}
            </ul>
          </div>`)}
          <div>
            <p class="ftr__title">${esc(f.contactTitle)}</p>
            <ul>
              <li><a href="mailto:${site.email}">${site.email}</a></li>
            </ul>
          </div>
        </nav>
      </div>
      <div class="ftr__bottom">
        <p>${esc(f.copyright)}</p>
        <p>${esc(f.privacy)}</p>
      </div>
    </div>
  </footer>`;
};

/* -------------------------------------------------------------- trang --- */

const renderBlock = (ctx, block) => {
  const render = BLOCKS[block.type];
  if (!render) throw new Error(`Không có khối "${block.type}"`);
  return render(ctx, block);
};

const page = (ctx) => `<!DOCTYPE html>
<html lang="${ctx.L.locale.code}">
<head>
${head(ctx)}
</head>
<body>
${header(ctx)}
  <main id="main">
${list(ctx.L.pages[ctx.page].blocks, (block) => renderBlock(ctx, block))}
  </main>
${footer(ctx)}
  <script src="${versioned('assets/js/main.js')}" defer></script>
</body>
</html>
`;

/* GitHub Pages trả 404.html cho mọi đường dẫn sai, kể cả dưới /en/, nên trang
   này mang cả hai ngôn ngữ và chỉ dùng đường dẫn tính từ gốc site. */
const notFound = () => `<!DOCTYPE html>
<html lang="${locales[0].locale.code}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>404 · ${esc(site.name)}</title>
  <meta name="robots" content="noindex">
  <meta name="color-scheme" content="light dark">
  <link rel="icon" href="/assets/images/favicon.ico" sizes="32x32">
  <link rel="icon" href="/assets/images/binean.svg" type="image/svg+xml">
  <link rel="stylesheet" href="${versioned('assets/css/fonts.css')}">
  <link rel="stylesheet" href="${versioned('assets/css/style.css')}">
${themeScript}
</head>
<body class="lost">
  <main class="lost__in">
    <a class="brand" href="/" aria-label="${esc(site.name)}">${mark(40)}<span class="brand__name">${esc(site.name)}</span></a>
    <p class="lost__code">404</p>
${list(locales, (l) => `    <section lang="${l.locale.code}">
      <h${l === locales[0] ? '1' : '2'}>${esc(l.notFound.title)}</h${l === locales[0] ? '1' : '2'}>
      <p>${esc(l.notFound.desc)}</p>
      <a class="btn ${l === locales[0] ? 'btn--primary' : 'btn--ghost'}" href="${pagePath(l, 'home')}">${esc(l.notFound.home)}</a>
    </section>`)}
  </main>
</body>
</html>
`;

const sitemap = () => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${list(
  pageNames.flatMap((name) => locales.map((L) => ({ name, L }))),
  ({ name, L }) => `  <url>
    <loc>${esc(pageUrl(L, name))}</loc>
    <lastmod>${site.updated}</lastmod>
${list(locales, (l) => `    <xhtml:link rel="alternate" hreflang="${l.locale.code}" href="${esc(pageUrl(l, name))}"/>`)}
    <xhtml:link rel="alternate" hreflang="x-default" href="${esc(pageUrl(locales[0], name))}"/>
  </url>`
)}
</urlset>
`;

/* --------------------------------------------------------------- ghi --- */

/** Bỏ khoảng trắng cuối dòng và dòng trống do các phần tùy chọn để lại. */
const tidy = (text) => text.replace(/[ \t]+$/gm, '').replace(/\n{3,}/g, '\n\n');

const write = (path, text) => {
  const file = join(root, path);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, tidy(text));
  return path;
};

const written = [];
for (const L of locales) {
  for (const name of pageNames) {
    written.push(write(`${L.locale.path}${routes[name]}index.html`, page({ L, page: name })));
  }
}
written.push(write('404.html', notFound()));
written.push(write('sitemap.xml', sitemap()));

console.log(`✓ Đã sinh ${written.length} file: ${written.join(', ')}`);
