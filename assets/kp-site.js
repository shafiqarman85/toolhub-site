/* KitPearl site effects: 3D card tilt, scroll reveal, count-up. No dependencies. */
(function () {
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches;

  function ready(fn) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn); else fn(); }


  // ---- Animated 3D icons: colour + motion by category (from manifest.json). ----
  var KINDS = {
    text: ['#c4b5fd', '#6d28d9', 'type'], calc: ['#6ee7b7', '#047857', 'press'], convert: ['#7dd3fc', '#1d4ed8', 'flip'],
    image: ['#fdba74', '#ea580c', 'tilt'], dev: ['#5eead4', '#0f766e', 'float'], pdf: ['#fca5a5', '#dc2626', 'stack'],
    daily: ['#fde68a', '#d97706', 'swing'], software: ['#67e8f9', '#0e7490', 'spin'], puzzle: ['#f9a8d4', '#db2777', 'bounce'],
    classic: ['#fde047', '#ca8a04', 'bounce'], board: ['#a5b4fc', '#4338ca', 'bounce'], template: ['#93c5fd', '#1e40af', 'stack'],
    data: ['#86efac', '#15803d', 'float'], career: ['#93c5fd', '#1e40af', 'stack'], visa: ['#5eead4', '#0f766e', 'swing'], business: ['#fde68a', '#b45309', 'press'], letters: ['#c4b5fd', '#5b21b6', 'stack'], quiz: ['#fdba74', '#c2410c', 'bounce'], game: ['#f9a8d4', '#be185d', 'bounce']
  };
  var me = document.currentScript && document.currentScript.src;
  var BASE = (window.KP_BASE) || (me ? me.replace(/assets\/kp-site\.js.*$/, '') : '');
  function slugOf(href) { var m = (href || '').replace(/\/+$/, '').split('/'); return m[m.length - 1]; }
  function paint(el, cat, i) {
    var k = KINDS[cat] || KINDS.dev;
    el.classList.add('kp-i3d');
    el.style.setProperty('--g1', k[0]); el.style.setProperty('--g2', k[1]);
    el.setAttribute('data-k', k[2]);
    el.style.animationDelay = ((i % 7) * 0.45) + 's';
    if (!el.querySelector('.kp-glyph')) { var g = document.createElement('span'); g.className = 'kp-glyph'; g.textContent = el.textContent; el.textContent = ''; el.appendChild(g); }
  }
  function icons(map) {
    [].forEach.call(document.querySelectorAll('.kp-card'), function (c, i) {
      var ico = c.querySelector('.kp-ico'); if (!ico) return;
      var o = map[slugOf(c.getAttribute('href'))];
      paint(ico, o ? o.category : (/\/games\//.test(c.getAttribute('href')) ? 'game' : 'dev'), i);
    });
    var it = window.KP_ITEM, h1 = document.querySelector('main h1, h1');
    if (it && h1 && !h1.querySelector('.kp-ico-xl')) {
      var o = map[it.slug];
      if (o && o.icon) { var x = document.createElement('span'); x.className = 'kp-ico-xl'; x.setAttribute('aria-hidden', 'true'); x.textContent = o.icon; h1.insertBefore(x, h1.firstChild); paint(x, o.category, 0); }
    }
  }
  ready(function () {
    icons({});
    if (!BASE || !window.fetch) return;
    fetch(BASE + 'manifest.json').then(function (r) { return r.json(); }).then(function (m) {
      var map = {}; (m.items || []).forEach(function (o) { map[o.slug] = o; }); icons(map);
    }).catch(function () {});
  });

  ready(function () {
    // 3D tilt on cards (mouse only).
    if (fine && !reduce) {
      document.addEventListener('pointermove', function (e) {
        var c = e.target.closest && e.target.closest('.kp-card');
        if (!c) return;
        var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        c.style.transform = 'perspective(900px) rotateX(' + ((0.5 - y) * 8).toFixed(2) + 'deg) rotateY(' + ((x - 0.5) * 10).toFixed(2) + 'deg) translateY(-3px)';
        c.style.setProperty('--mx', (x * 100) + '%'); c.style.setProperty('--my', (y * 100) + '%');
      });
      document.addEventListener('pointerout', function (e) {
        var c = e.target.closest && e.target.closest('.kp-card');
        if (c && !c.contains(e.relatedTarget)) c.style.transform = '';
      });
    }

    // Word-by-word reveal tied to scroll position.
    var reveals = [].slice.call(document.querySelectorAll('.kp-reveal'));
    reveals.forEach(function (el) {
      var words = el.textContent.trim().split(/\s+/);
      el.innerHTML = words.map(function (w) { return '<span class="w">' + w.replace(/</g, '&lt;') + '</span>'; }).join(' ');
    });
    function onScroll() {
      var vh = window.innerHeight;
      reveals.forEach(function (el) {
        var r = el.getBoundingClientRect();
        var p = reduce ? 1 : Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
        var ws = el.querySelectorAll('.w'), n = Math.round(p * ws.length);
        for (var i = 0; i < ws.length; i++) ws[i].classList.toggle('on', i < n);
      });
    }
    if (reveals.length) { window.addEventListener('scroll', onScroll, { passive: true }); window.addEventListener('resize', onScroll); onScroll(); }

    // Fade-up for groups and promise blocks.
    var fades = document.querySelectorAll('.kp-home-group, .kp-promise > div, .kp-findbar, .kp-related');
    if ('IntersectionObserver' in window && !reduce) {
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -10% 0px' });
      fades.forEach(function (f) { f.classList.add('kp-fade'); io.observe(f); });
    }

    // Count-up numbers in the strip.
    var nums = document.querySelectorAll('[data-count]');
    if ('IntersectionObserver' in window && !reduce) {
      var co = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (!e.isIntersecting) return; co.unobserve(e.target);
          var el = e.target, end = +el.getAttribute('data-count'), t0 = performance.now();
          (function step(t) { var k = Math.min(1, (t - t0) / 1200); el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); })(t0);
        });
      });
      nums.forEach(function (n) { n.textContent = '0'; co.observe(n); });
    }
  });
})();
