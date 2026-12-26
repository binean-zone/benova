/**
 * So cấu trúc hai bản ngôn ngữ và kiểm mọi liên kết trong nội dung.
 *
 *   node scripts/check-content.mjs
 *
 * Vì sao cần: sửa vi.mjs mà quên en.mjs thì trang VẪN build được và VẪN deploy
 * được, chỉ có nội dung là lệch, và không ai thấy cho tới khi có người mở bản
 * tiếng Anh. Script này biến lỗi âm thầm đó thành lỗi build.
 *
 * So hình dạng, không so chữ: cùng tập khoá ở mọi tầng, cùng độ dài mảng, cùng
 * kiểu dữ liệu. Những trường mang ý nghĩa kỹ thuật thì so cả giá trị.
 */
import vi from '../content/vi.mjs';
import en from '../content/en.mjs';
import { crops, families, hiddenRoutes, routes, shots } from '../content/shared.mjs';

/** Trường kỹ thuật: hai ngôn ngữ phải giống hệt nhau. */
const IDENTICAL = new Set(['type', 'id', 'key', 'icon', 'shot', 'crop', 'kind', 'tone', 'actor', 'to']);
/** Giới hạn độ dài để công cụ tìm kiếm không cắt cụt. */
const LIMITS = { title: 60, description: 155 };

/** Mọi trang phải có nội dung, kể cả trang đang ẩn. */
const knownPages = { ...routes, ...hiddenRoutes };
const problems = [];

const kindOf = (value) => (Array.isArray(value) ? 'array' : value === null ? 'null' : typeof value);

const walk = (a, b, path) => {
  const at = kindOf(a);
  const bt = kindOf(b);
  if (at !== bt) {
    problems.push(`${path}: vi là ${at}, en là ${bt}`);
    return;
  }
  if (at === 'array') {
    if (a.length !== b.length) {
      problems.push(`${path}: vi có ${a.length} phần tử, en có ${b.length}`);
      return;
    }
    a.forEach((item, i) => walk(item, b[i], `${path}[${i}]`));
    return;
  }
  if (at !== 'object') return;

  for (const key of new Set([...Object.keys(a), ...Object.keys(b)])) {
    const next = path ? `${path}.${key}` : key;
    if (!(key in a)) {
      problems.push(`${next}: chỉ có ở en`);
    } else if (!(key in b)) {
      problems.push(`${next}: chỉ có ở vi`);
    } else if (IDENTICAL.has(key) && kindOf(a[key]) === 'string' && a[key] !== b[key]) {
      problems.push(`${next}: phải giống nhau nhưng vi="${a[key]}" còn en="${b[key]}"`);
    } else {
      walk(a[key], b[key], next);
    }
  }
};

/* `locale` đương nhiên khác nhau giữa hai ngôn ngữ. */
const { locale: viLocale, ...viRest } = vi;
const { locale: enLocale, ...enRest } = en;
walk(viRest, enRest, '');

/** Gom mọi giá trị của một khoá trong một cây nội dung. */
const collect = (value, name, out = []) => {
  if (Array.isArray(value)) {
    value.forEach((item) => collect(item, name, out));
  } else if (value && typeof value === 'object') {
    for (const [key, child] of Object.entries(value)) {
      if (key === name && typeof child === 'string') out.push(child);
      else collect(child, name, out);
    }
  }
  return out;
};

for (const [code, content] of [
  ['vi', vi],
  ['en', en],
]) {
  /* Mỗi trang có không gian id riêng. Trang NOVA còn mang id của bốn nhóm. */
  const idsOf = Object.fromEntries(
    Object.entries(content.pages).map(([name, page]) => [name, new Set(collect(page.blocks, 'id'))])
  );

  for (const page of Object.keys(knownPages)) {
    if (!content.pages[page]) problems.push(`${code}: thiếu trang "${page}"`);
  }
  for (const family of Object.values(families)) {
    if (!idsOf.nova?.has(family.anchor)) problems.push(`${code}/nova: thiếu mục #${family.anchor}`);
  }

  const check = (to, where, currentPage) => {
    const [target, hash] = to.startsWith('#') ? [currentPage, to.slice(1)] : to.split('#');
    if (!target) {
      problems.push(`${code}/${where}: "${to}" chỉ dùng được bên trong một trang`);
    } else if (!(target in knownPages)) {
      problems.push(`${code}/${where}: "${to}" trỏ tới trang không có`);
    } else if (target in hiddenRoutes && target !== currentPage) {
      problems.push(`${code}/${where}: "${to}" trỏ tới trang đang ẩn`);
    } else if (hash && !idsOf[target]?.has(hash)) {
      problems.push(`${code}/${where}: "${to}" trỏ tới mục #${hash} không tồn tại`);
    }
  };

  for (const [name, page] of Object.entries(content.pages)) {
    for (const to of collect(page.blocks, 'to')) check(to, name, name);
    for (const shot of collect(page.blocks, 'shot')) {
      if (!(shot in shots)) problems.push(`${code}/${name}: không có ảnh "${shot}"`);
    }
    for (const crop of collect(page.blocks, 'crop')) {
      if (!(crop in crops)) problems.push(`${code}/${name}: không có mảnh giao diện "${crop}"`);
    }
    if (!idsOf[name].has('contact')) problems.push(`${code}/${name}: thiếu khối liên hệ #contact`);
    for (const [field, limit] of Object.entries(LIMITS)) {
      const length = page.seo?.[field]?.length ?? 0;
      if (!length || length > limit) {
        problems.push(`${code}/${name}: seo.${field} dài ${length} ký tự, cần từ 1 đến ${limit}`);
      }
    }
  }

  /* Menu và footer xuất hiện trên mọi trang nên không được dùng `#mục` trần. */
  for (const to of [...collect(content.nav, 'to'), ...collect(content.footer, 'to')]) {
    check(to, 'nav/footer', '');
  }
}

if (problems.length) {
  console.error('✗ Nội dung chưa khớp:\n');
  for (const problem of problems) console.error(`  · ${problem}`);
  console.error(`\n${problems.length} vấn đề. Sửa content/vi.mjs hoặc content/en.mjs.`);
  process.exit(1);
}

console.log('✓ vi và en khớp cấu trúc, mọi liên kết trong nội dung đều có đích');
