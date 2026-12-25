/**
 * Dấu thương hiệu, bộ icon và hình minh họa quỹ đạo ở hero trang chủ.
 *
 * Mọi hình đều là SVG inline: không tải thêm file, đổi màu theo theme qua biến
 * CSS và co giãn theo khung chứa. Chữ B là đường nét vẽ sẵn chứ không phải
 * ký tự, nên hiển thị giống nhau trên mọi máy.
 */
import { families } from '../content/shared.mjs';

const esc = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

/** Chữ B đậm có chân, cỡ 100 đơn vị, gốc tọa độ ở đường chân chữ. */
export const B_PATH =
  'M42.87-49.32Q42.87-55.03 40.41-57.57Q37.94-60.11 32.28-60.11L25.49-60.11L25.49-37.30L32.67-37.30Q37.89-37.30 40.38-40.04Q42.87-42.77 42.87-49.32M47.80-19.09Q47.80-25.59 44.56-28.76Q41.31-31.93 33.94-31.93L25.49-31.93L25.49-5.37Q32.52-5.08 36.57-5.08Q42.29-5.08 45.04-8.54Q47.80-12.01 47.80-19.09M14.45 0L1.66 0L1.66-3.56L10.11-4.88L10.11-60.64L1.66-61.91L1.66-65.48L33.45-65.48Q46.48-65.48 52.69-61.99Q58.89-58.50 58.89-50.68Q58.89-44.82 55.22-40.58Q51.56-36.33 45.41-35.01Q54.54-34.08 59.23-30.05Q63.92-26.03 63.92-19.09Q63.92-9.57 56.88-4.64Q49.85 0.29 36.72 0.29';

export const BRAND_COLOR = '#0d9488';

/** Dấu Binean: hình tròn xanh ngọc với chữ B trắng. */
export const mark = (size = 28) =>
  `<svg class="mark" width="${size}" height="${size}" viewBox="0 0 60 60" aria-hidden="true" focusable="false"><circle cx="30" cy="30" r="30" fill="${BRAND_COLOR}"/><path fill="#fff" transform="translate(10.3 49.6) scale(.6)" d="${B_PATH}"/></svg>`;

/** File SVG độc lập của dấu thương hiệu, dùng cho favicon và ảnh chia sẻ. */
export const markFile = () =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 60" width="60" height="60"><circle cx="30" cy="30" r="30" fill="${BRAND_COLOR}"/><path fill="#fff" transform="translate(10.3 49.6) scale(.6)" d="${B_PATH}"/></svg>\n`;

const ICONS = {
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5"/><path d="m3 16 9 5 9-5"/>',
  flow: '<circle cx="6" cy="5.5" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="M6 8v4.5a6 6 0 0 0 6 6h3.5"/><path d="M13 5.5h3a2 2 0 0 1 2 2V11"/>',
  decide: '<circle cx="9" cy="8" r="3.5"/><path d="M3 20a6 6 0 0 1 12 0"/><path d="m16 11 2 2 4-4"/>',
  vault: '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v12c0 1.66 3.13 3 7 3s7-1.34 7-3V6"/><path d="M5 12c0 1.66 3.13 3 7 3s7-1.34 7-3"/>',
  plug: '<path d="M9 3v5"/><path d="M15 3v5"/><path d="M6 8h12v3a6 6 0 0 1-12 0V8Z"/><path d="M12 17v4"/>',
  layout: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18"/><path d="M9 9v11"/>',
  tool: '<path d="M4 7h9"/><path d="M19 7h1"/><circle cx="16" cy="7" r="2.5"/><path d="M4 17h1"/><path d="M11 17h9"/><circle cx="8" cy="17" r="2.5"/>',
  arrow: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.9 4.9 1.4 1.4"/><path d="m17.7 17.7 1.4 1.4"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m4.9 19.1 1.4-1.4"/><path d="m17.7 6.3 1.4-1.4"/>',
  moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"/>',
  menu: '<path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/>',
  close: '<path d="m6 6 12 12"/><path d="M18 6 6 18"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7.5 9 6 9-6"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  person: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/>',
  agent: '<rect x="5" y="8" width="14" height="11" rx="3"/><path d="M12 4v4"/><path d="M9.5 13v1"/><path d="M14.5 13v1"/>',
  machine: '<rect x="6.5" y="6.5" width="11" height="11" rx="2"/><path d="M10 10h4v4h-4z"/><path d="M9.5 3.5v3M14.5 3.5v3M9.5 17.5v3M14.5 17.5v3M3.5 9.5h3M3.5 14.5h3M17.5 9.5h3M17.5 14.5h3"/>',
  expand: '<path d="M14 4h6v6"/><path d="M20 4 13 11"/><path d="M10 20H4v-6"/><path d="m4 20 7-7"/>',
};

/** Icon nét mảnh 24 điểm; chỉ trang trí nên ẩn với trình đọc màn hình. */
export const icon = (name, size = 20) => {
  if (!ICONS[name]) throw new Error(`Không có icon "${name}"`);
  return `<svg class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[name]}</svg>`;
};

/* ------------------------------------------------------------- quỹ đạo -- */

/**
 * Hệ mặt trời ở hero trang chủ: Binean ở giữa, mỗi nhóm của NOVA là một hành
 * tinh.
 *
 * Dựng bằng CSS 3D thật: sân khấu có perspective, mọi lớp đều preserve-3d.
 * Elip, xa gần và việc hành tinh chui ra sau mặt trời đều là kết quả của phép
 * chiếu phối cảnh chứ không phải keyframe mô phỏng. Thêm hay bớt hành tinh chỉ
 * cần sửa `nodes` của hình trong nội dung và `planet` trong `shared.mjs`.
 */
export const orbitStage = ({ label, core = 'B', nodes }) => {
  const R_INNER = 0.28;
  const R_OUTER = 0.5;
  // Khoảng cách giữa các quỹ đạo cố định theo bố cục bốn hành tinh đầu (N, O, V, A):
  // thêm hành tinh thì mở rộng ra ngoài, không dồn lại làm đổi đường đi của các hành tinh cũ.
  const BASE_ORBITS = 4;

  // Hành tinh to nhỏ chênh nhau rõ rệt.
  const SCALES = [1, 1.2, 1.14, 0.94, 0.8, 0.94];
  // Chu kỳ quỹ đạo trong cùng, tính bằng giây.
  const BASE_PERIOD = 19;
  // Mặt phẳng quỹ đạo: mỗi hành tinh một hướng nút lên và một độ nghiêng riêng,
  // nên không cái nào cùng mặt phẳng với cái nào.
  const NODES = [-26, 12, -7, 31, -16, 22];
  const INCLINATIONS = [-9, 6, -3, 11, -6, 8];

  const orbits = nodes.map((node, i) => {
    const family = families[node.key];
    const t = i / (BASE_ORBITS - 1);
    const radius = R_INNER + (R_OUTER - R_INNER) * t;
    // Chu kỳ theo định luật Kepler 3: T tỉ lệ với r mũ 1.5. Quỹ đạo ngoài chậm
    // hơn hẳn quỹ đạo trong chứ không chỉ chậm hơn một chút.
    const duration = Math.round(BASE_PERIOD * Math.pow(radius / R_INNER, 1.5));
    // Góc vàng: các hành tinh không bao giờ xếp thành hình sao đều.
    const angle = (i * 137.508) % 360;
    // Animation ghi đè transform nên lệch pha bằng delay âm thay vì rotate tĩnh.
    const delay = -(angle / 360) * duration;
    return {
      key: node.key,
      title: `${family.name} — ${node.role}`,
      color: family.planet.color,
      ring: Boolean(family.planet.ring),
      radius,
      duration,
      delay,
      angle,
      scale: SCALES[i % SCALES.length],
      node: NODES[i % NODES.length],
      incl: INCLINATIONS[i % INCLINATIONS.length],
    };
  });

  /* Chuỗi biến đổi từ ngoài vào trong:
       .orbit-scene  rotateX(scene)              nghiêng cả hệ để nhìn chếch
       .sat-plane    rotateZ(node) rotateX(incl) mặt phẳng riêng của quỹ đạo
       .sat          rotateZ(θ)                  quay quanh mặt trời   (động)
       .sat-pos      translateX(r)               đẩy ra bán kính
       .sat-chip     rotateZ(-θ)                 billboard phần động   (động)
       .sat-body     rotateX(-incl) rotateZ(-node) rotateX(-scene)     billboard
     Ba phép quay cuối là nghịch đảo của toàn bộ chuỗi trên, nên thân hành tinh
     luôn quay mặt về phía người xem và chữ luôn đứng thẳng. */
  const planets = orbits
    .map(
      (o) => `              <li class="sat-plane" style="--rf:${o.radius.toFixed(4)}; --node:${o.node}deg; --incl:${o.incl}deg; --dur:${o.duration}s; --delay:${o.delay.toFixed(2)}s; --static-a:${o.angle.toFixed(2)}deg; --c:${esc(o.color)}; --ps:${o.scale}">
                <span class="sat"><span class="sat-pos"><span class="sat-chip"><span class="sat-body${o.ring ? ' sat-ringed' : ''}" title="${esc(o.title)}"><span class="sat-key">${esc(o.key)}</span></span></span></span></span>
              </li>`
    )
    .join('\n');

  /* Trường sao tĩnh, sinh bằng PRNG có seed để mỗi lần build ra đúng một kết
     quả — nếu ngẫu nhiên thật thì CI sẽ thấy index.html đổi sau mỗi lần build. */
  let seed = 20260824;
  const rand = () => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed / 2147483648;
  };
  const stars = Array.from({ length: 42 }, () => {
    const size = (rand() * 1.6 + 0.8).toFixed(2);
    return `<i style="--x:${(rand() * 100).toFixed(2)}%; --y:${(rand() * 100).toFixed(2)}%; --s:${size}px; --tw:${(rand() * 4 + 3).toFixed(2)}s; --td:${(rand() * 5).toFixed(2)}s"></i>`;
  }).join('');

  return `<div class="orbit-stage" role="img" aria-label="${esc(label)}">
            <div class="starfield" aria-hidden="true">${stars}</div>
            <div class="orbit-corona"></div>
            <div class="orbit-flare"></div>
            <div class="orbit-scene">
              <div class="orbit-core"><span class="core-name">${esc(core)}</span></div>
              <ul class="orbit-sats">
${planets}
              </ul>
            </div>
          </div>`;
};
