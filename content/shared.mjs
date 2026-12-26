/**
 * Những gì không đổi theo ngôn ngữ: thương hiệu, địa chỉ liên hệ, đường dẫn,
 * bốn nhóm của mô hình và ảnh sản phẩm. Để chung một chỗ để hai bản ngôn ngữ
 * không trôi dạt khỏi nhau.
 */
export const site = {
  name: 'Binean',
  url: 'https://binean.com/',
  email: 'binean.enova@gmail.com',
  /** Ngày nội dung được rà soát lần cuối; dùng cho sitemap. */
  updated: '2026-12-26',
};

/** Đường dẫn của từng trang đang đăng, tính từ gốc của mỗi ngôn ngữ. */
export const routes = {
  home: '',
  ordo: 'ordo/',
  luna: 'luna/',
};

/**
 * Trang đang ẩn: nội dung vẫn nằm trong `vi.mjs`/`en.mjs` và vẫn được kiểm cấu
 * trúc, nhưng không được sinh ra, không vào sitemap và không trang đang đăng nào
 * được liên kết tới. Muốn đăng lại thì chuyển mục về `routes`.
 */
export const hiddenRoutes = { nova: 'nova/' };

/** Bốn nhóm N, O, V, A. `anchor` là id của mục tương ứng trên trang NOVA. */
export const families = {
  N: { name: 'Nexus', anchor: 'nexus', planet: { color: '#fbbf24' } },
  O: { name: 'Orbit', anchor: 'orbit', planet: { color: '#a78bfa', ring: true } },
  V: { name: 'Vista', anchor: 'vista', planet: { color: 'var(--vista)' } },
  A: { name: 'AIRA', anchor: 'aira', planet: { color: '#2dd4bf' } },
};

/**
 * Ảnh bản thiết kế giao diện trong `assets/images/product/`. Mỗi ảnh có bản
 * 1080 và 2160 điểm ảnh; `phone` là bản dựng riêng cho màn hình hẹp.
 */
export const shots = {
  home: { file: 'work-home', width: 1440, height: 900, phone: { file: 'work-phone', width: 390, height: 844 } },
  flow: { file: 'work-flow', width: 1440, height: 1080 },
  thread: { file: 'work-thread', width: 1440, height: 1080 },
  signin: { file: 'sign-in', width: 1440, height: 900 },
};

/**
 * Mảnh giao diện cắt từ bản thiết kế, phóng to để đọc được chữ. `width` và
 * `height` là cỡ gốc tính bằng px CSS; file có hai bản rộng 800 và 1600 px.
 */
export const crops = {
  waiting: { file: 'crop-waiting', width: 780, height: 285 },
  flow: { file: 'crop-flow', width: 732, height: 540 },
  review: { file: 'crop-review', width: 648, height: 247 },
  decide: { file: 'crop-decide', width: 620, height: 306 },
};
