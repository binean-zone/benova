/**
 * binean.com — hành vi phía trình duyệt.
 *
 * Không dùng thư viện ngoài: nút đổi theme, menu trên màn hình hẹp, viền
 * header khi cuộn và hiệu ứng hiện dần. Trang vẫn đủ nội dung nếu file này
 * không chạy.
 */
(function () {
  'use strict';

  var root = document.documentElement;
  var THEME_KEY = 'binean-theme';
  var THEME_COLORS = { light: '#ffffff', dark: '#0a121e' };

  /* ------------------------------------------------------------ theme -- */

  var themeToggle = document.getElementById('theme-toggle');
  var darkQuery = window.matchMedia('(prefers-color-scheme: dark)');

  function currentTheme() {
    var chosen = root.getAttribute('data-theme');
    if (chosen === 'light' || chosen === 'dark') return chosen;
    return darkQuery.matches ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (e) {
      /* Chế độ riêng tư: theme vẫn đổi trong lần xem này. */
    }
    var metas = document.querySelectorAll('meta[name="theme-color"]');
    for (var i = 0; i < metas.length; i++) metas[i].setAttribute('content', THEME_COLORS[theme]);
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      applyTheme(currentTheme() === 'dark' ? 'light' : 'dark');
    });
  }

  /* ------------------------------------------------------------- menu -- */

  var navToggle = document.getElementById('nav-toggle');
  var nav = document.getElementById('site-nav');

  function setNav(open) {
    nav.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? navToggle.dataset.labelClose : navToggle.dataset.labelOpen);
  }

  if (navToggle && nav) {
    navToggle.addEventListener('click', function () {
      setNav(navToggle.getAttribute('aria-expanded') !== 'true');
    });

    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) setNav(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key !== 'Escape' || navToggle.getAttribute('aria-expanded') !== 'true') return;
      setNav(false);
      navToggle.focus();
    });

    window.matchMedia('(min-width: 62.01rem)').addEventListener('change', function (event) {
      if (event.matches) setNav(false);
    });
  }

  /* ----------------------------------------------------------- header -- */

  var header = document.getElementById('site-header');

  function onScroll() {
    if (header) header.classList.toggle('is-stuck', window.scrollY > 8);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* -------------------------------------------------------- hiện dần -- */

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!reduceMotion && 'IntersectionObserver' in window) {
    var targets = document.querySelectorAll(
      '.sec__head, .fams > li, .feats > li, .row, .prod, .band, .board__col, .split__col, .planned, .product__intro, .shot, .appcard, .status, .family__text, .points > li, .steps > li, .faq, .cta__card'
    );

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-in');
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
    );

    Array.prototype.forEach.call(targets, function (el) {
      /* Phần đã nằm trong màn hình lúc tải thì để yên, không ẩn rồi hiện lại. */
      if (el.getBoundingClientRect().top < window.innerHeight) return;
      var siblings = el.parentNode ? el.parentNode.children : [];
      var index = Array.prototype.indexOf.call(siblings, el);
      if (el.matches('li') && index > 0) el.style.setProperty('--delay', Math.min(index, 4) * 70 + 'ms');
      el.classList.add('js-reveal');
      observer.observe(el);
    });
  }
})();
