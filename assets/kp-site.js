/* KitPearl site effects: 3D card tilt, scroll reveal, count-up. No dependencies. */
(function () {
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches;

  function ready(fn) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn); else fn(); }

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
