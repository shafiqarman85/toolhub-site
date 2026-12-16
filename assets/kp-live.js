/* KitPearl home "live" sections below the 3D hero. Built from manifest.json, loaded by kp-site.js on the front page.
   Pure DOM + CSS 3D, one rAF scroll loop, respects prefers-reduced-motion. */
(function () {
  var BASE = window.KP_BASE || '', reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  var home = document.querySelector('.kp-home'); if (!home || home.getAttribute('data-live')) return; home.setAttribute('data-live', '1');
  var KIND = window.KP_KINDS || {};
  function h(t, a, kids) { var e = document.createElement(t); if (a) for (var k in a) { if (k === 'class') e.className = a[k]; else if (k === 'text') e.textContent = a[k]; else if (k === 'html') e.innerHTML = a[k]; else if (k === 'style') e.setAttribute('style', a[k]); else e.setAttribute(k, a[k]); } (kids || []).forEach(function (c) { if (c) e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); }); return e; }
  var SEC = { tool: 'tools', game: 'games', template: 'templates', data: 'data' };
  function url(o) { return '/' + SEC[o.type] + '/' + o.slug + '/'; }
  function ico(o, cls) { var k = KIND[o.category] || KIND.dev || ['#5eead4', '#0f766e', 'float']; var s = h('span', { class: 'kp-ico kp-i3d ' + (cls || ''), 'data-k': k[2], style: '--g1:' + k[0] + ';--g2:' + k[1] + ';animation-delay:' + (Math.random() * 3).toFixed(2) + 's', 'aria-hidden': 'true' }); s.appendChild(h('span', { class: 'kp-glyph', text: o.icon || '✨' })); if (window.KP_VIS) window.KP_VIS(s); else s.classList.add('kp-vis'); return s; }
  var watchers = [];
  function watch(el, fn) { watchers.push({ el: el, fn: fn }); }
  var vy = 0, lastY = scrollY, ticking = false;
  function frame() {
    ticking = false; var vh = innerHeight, y = scrollY; vy = vy * 0.85 + (y - lastY) * 0.15; lastY = y;
    var rs = watchers.map(function (w) { return w.el.getBoundingClientRect(); }); // read all first, then write (no layout thrash)
    watchers.forEach(function (w, i) { var r = rs[i]; if (r.bottom < -200 || r.top > vh + 200) return; w.fn(Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height))), r, vh); });
    if (Math.abs(vy) > 0.2) req();
  }
  function req() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
  addEventListener('scroll', req, { passive: true }); addEventListener('resize', req);
  var mx = 0, my = 0; if (fine && !reduce) addEventListener('pointermove', function (e) { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; req(); }, { passive: true });

  function build(m) {
    var items = m.items || [], cats = m.categories || {}, hero = home.querySelector('.kp-hero3d'), strip = home.querySelector('.kp-strip'), statement = home.querySelector('.kp-statement'), find = home.querySelector('.kp-findbar'), promise = home.querySelector('.kp-promise');
    var groups = {}; [].forEach.call(home.querySelectorAll('.kp-home-group'), function (g) { var a = g.querySelector('.kp-more'), href = a ? a.getAttribute('href') : ''; for (var t in SEC) if (href.indexOf('/' + SEC[t] + '/') >= 0) groups[t] = g; });
    var total = items.length, byType = {}; items.forEach(function (o) { (byType[o.type] = byType[o.type] || []).push(o); });

    if (strip) [].forEach.call(strip.querySelectorAll('[data-count]'), function (b) { if (+b.getAttribute('data-count') === 0) { var it = b.closest('.kp-strip-item'); if (it) it.remove(); } });
    if (strip) strip.style.gridTemplateColumns = 'repeat(' + strip.children.length + ',1fr)';
    /* A. Colour carousel of categories (two rows, opposite directions) */
    var catList = Object.keys(cats).map(function (k) { var list = items.filter(function (o) { return o.category === k; }); return { k: k, label: cats[k], list: list }; }).filter(function (c) { return c.list.length; });
    function tile(c) { var o = c.list[0], kd = KIND[c.k] || ['#5eead4', '#0f766e']; var a = h('a', { class: 'kp-lv-tile', href: url(o).replace(o.slug + '/', '') + '#' + c.k, style: '--t1:' + kd[0] + ';--t2:' + kd[1] }); a.appendChild(ico(o, 'kp-lv-tico')); a.appendChild(h('b', { text: c.label })); a.appendChild(h('small', { text: c.list.length + ' free' })); return a; }
    var car = h('section', { class: 'kp-lv kp-lv-car', 'aria-label': 'Categories' });
    [0, 1].forEach(function (r) { var row = h('div', { class: 'kp-lv-row' + (r ? ' rev' : '') }), track = h('div', { class: 'kp-lv-track' }); var src = r ? catList.slice().reverse() : catList; for (var rep = 0; rep < 3; rep++) src.forEach(function (c) { track.appendChild(tile(c)); }); row.appendChild(track); car.appendChild(row); });
    hero.parentNode.insertBefore(car, hero.nextSibling);
    var tracks = [].slice.call(car.querySelectorAll('.kp-lv-track'));
    car.addEventListener('mouseenter', function () { tracks.forEach(function (t) { t.style.animationPlayState = 'paused'; }); }); car.addEventListener('mouseleave', function () { tracks.forEach(function (t) { t.style.animationPlayState = ''; }); });
    watch(car, function () { var boost = 1 + Math.min(4, Math.abs(vy) / 6); tracks.forEach(function (t) { var a = t.getAnimations && t.getAnimations()[0]; if (a) a.playbackRate = boost; }); });

    /* B. Big headline + orbit collage of floating 3D icons */
    var orb = h('section', { class: 'kp-lv kp-lv-orbit' }), words = (total + ' free tools, games & templates that just work').toUpperCase().split(' ');
    var head = h('h2', { class: 'kp-lv-huge' }); words.forEach(function (w, i) { head.appendChild(h('span', { class: 'kp-lv-w' + (w.length <= 3 && i ? ' small' : ''), text: w })); head.appendChild(document.createTextNode(' ')); });
    var ring = h('div', { class: 'kp-lv-rings', 'aria-hidden': 'true', html: '<svg viewBox="0 0 1000 1000"><circle cx="500" cy="500" r="300"/><circle cx="500" cy="500" r="420"/><circle cx="500" cy="500" r="490"/></svg>' });
    var pick = items.filter(function (o, i) { return i % Math.max(1, Math.floor(total / 14)) === 0; }).slice(0, 14), chips = [];
    pick.forEach(function (o, i) { var a = h('a', { class: 'kp-lv-chip', href: url(o), title: o.title }); a.appendChild(ico(o)); a.appendChild(h('span', { class: 'kp-lv-clab', text: o.title })); var ang = i / pick.length * Math.PI * 2, rad = [30, 42, 49][i % 3]; a.style.left = (50 + Math.cos(ang) * rad) + '%'; a.style.top = (50 + Math.sin(ang) * rad * .8) + '%'; a._d = .4 + (i % 4) * .25; a._a = ang; chips.push(a); ring.appendChild(a); });
    orb.appendChild(ring); orb.appendChild(head);
    orb.appendChild(h('p', { class: 'kp-lv-sub', text: 'No sign-up. No uploads. No watermarks. Everything runs on your own phone or computer.' }));
    (statement || strip).parentNode.insertBefore(orb, (statement || strip).nextSibling);
    var wEls = [].slice.call(head.children);
    watch(orb, function (p) {
      wEls.forEach(function (w, i) { var k = Math.min(1, Math.max(0, (p - .12 - i * .025) * 4)); w.style.opacity = .12 + k * .88; w.style.transform = 'translateY(' + ((1 - k) * 40) + 'px) scale(' + (.9 + k * .1) + ')'; });
      var rot = (p - .5) * 40; ring.querySelector('svg').style.transform = 'rotate(' + rot + 'deg)';
      chips.forEach(function (c) { c.style.transform = 'translate(-50%,-50%) translate3d(' + (mx * 60 * c._d) + 'px,' + ((p - .5) * -260 * c._d + my * 40 * c._d) + 'px,0) rotate(' + (Math.sin(c._a + p * 6) * 8) + 'deg)'; });
    });

    /* C. Pinned horizontal journey (how it works) */
    var steps = [['01', 'Pick a tool', 'Search 100+ free tools, games and templates. Every one opens in a second.', '🔎', 'convert'], ['02', 'Drop your file or type', 'Photos, PDFs, text, numbers: everything stays on your device.', '📂', 'pdf'], ['03', 'It works in your browser', 'No app to install, no account, no waiting in a queue.', '⚡', 'calc'], ['04', 'Download. Done. Free.', 'No watermark, no limits, no "premium" pop-up. Come back any time.', '🎉', 'puzzle']];
    var jr = h('section', { class: 'kp-lv kp-lv-journey' }), stick = h('div', { class: 'kp-lv-stick' }), trk = h('div', { class: 'kp-lv-htrack' });
    stick.appendChild(h('h2', { class: 'kp-lv-jt', html: 'How <em>it</em> works' }));
    steps.forEach(function (s) { var kd = KIND[s[4]] || ['#5eead4', '#0f766e']; var pnl = h('div', { class: 'kp-lv-panel', style: '--t1:' + kd[0] + ';--t2:' + kd[1] }); pnl.appendChild(h('span', { class: 'kp-lv-num', text: s[0] })); pnl.appendChild(ico({ icon: s[3], category: s[4] }, 'kp-lv-pico')); pnl.appendChild(h('h3', { text: s[1] })); pnl.appendChild(h('p', { text: s[2] })); trk.appendChild(pnl); });
    stick.appendChild(trk); jr.appendChild(stick);
    (find || orb).parentNode.insertBefore(jr, find || orb.nextSibling);
    watch(jr, function (p, r, vh) {
      if (innerWidth < 800) { trk.style.transform = ''; return; }
      var span = r.height - vh, q = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0, max = trk.scrollWidth - innerWidth + 80;
      trk.style.transform = 'translate3d(' + (-q * max) + 'px,0,0)';
      [].forEach.call(trk.children, function (c, i) { var d = Math.abs(q * (steps.length - 1) - i); c.style.setProperty('--k', Math.max(0, 1 - d)); });
    });

    /* D. Group skins: giant moving outline word + staggered 3D card entrance */
    Object.keys(groups).forEach(function (t) {
      var g = groups[t]; g.classList.add('kp-lv-group', 'kp-lv-g-' + t);
      var ghost = h('div', { class: 'kp-lv-ghost', 'aria-hidden': 'true', text: (SEC[t] + ' · ' + SEC[t] + ' · ' + SEC[t] + ' · ').toUpperCase() }); g.insertBefore(ghost, g.firstChild);
      watch(g, function (p) { ghost.style.transform = 'translate3d(' + (-p * 30) + '%,0,0)'; });
      [].forEach.call(g.querySelectorAll('.kp-card'), function (c, i) { c.classList.add('kp-lv-card'); c.style.setProperty('--d', (i % 8) * 0.05 + 's'); });
    });
    if ('IntersectionObserver' in window) { var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('kp-lv-on'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' }); [].forEach.call(home.querySelectorAll('.kp-lv-card'), function (c) { io.observe(c); }); }

    /* E. Arcade band before games */
    if (groups.game) {
      var arc = h('section', { class: 'kp-lv kp-lv-arcade' }), cv = h('canvas', { class: 'kp-lv-stars', 'aria-hidden': 'true' }), row = h('div', { class: 'kp-lv-arow' });
      (byType.game || []).slice(0, 10).forEach(function (o, i) { var a = h('a', { href: url(o), class: 'kp-lv-gico', title: o.title, style: 'animation-delay:' + (i * .12) + 's' }); a.appendChild(ico(o)); row.appendChild(a); });
      arc.appendChild(cv); arc.appendChild(h('h2', { class: 'kp-lv-neon', text: 'PRESS PLAY' })); arc.appendChild(h('p', { text: (byType.game || []).length + ' free browser games. No download, no ads in your way.' })); arc.appendChild(row);
      groups.game.parentNode.insertBefore(arc, groups.game);
      var cx = cv.getContext('2d'), st = [], on = false;
      function size() { cv.width = arc.clientWidth; cv.height = arc.clientHeight; st = []; for (var i = 0; i < 90; i++) st.push([Math.random() * cv.width, Math.random() * cv.height, Math.random() * 2 + .4]); }
      function draw() { if (!on) return; cx.clearRect(0, 0, cv.width, cv.height); st.forEach(function (s) { s[0] -= s[2] * (1 + Math.abs(vy) * .2); if (s[0] < 0) { s[0] = cv.width; s[1] = Math.random() * cv.height; } cx.fillStyle = s[2] > 1.8 ? '#7fe3d4' : 'rgba(234,246,243,.7)'; cx.fillRect(s[0], s[1], s[2] * 2, s[2] * 2); }); requestAnimationFrame(draw); }
      size(); addEventListener('resize', size);
      if (!reduce && 'IntersectionObserver' in window) new IntersectionObserver(function (es) { on = es[0].isIntersecting; if (on) draw(); }).observe(arc);
    }

    /* F. Template paper fan before templates */
    if (groups.template && byType.template) {
      var fan = h('section', { class: 'kp-lv kp-lv-fan' }), deck = h('div', { class: 'kp-lv-deck' }), papers = [];
      byType.template.slice(0, 7).forEach(function (o, i) { var a = h('a', { class: 'kp-lv-paper', href: url(o) }); a.appendChild(h('span', { class: 'kp-lv-pline w60' })); a.appendChild(h('b', { text: o.title })); for (var l = 0; l < 6; l++) a.appendChild(h('span', { class: 'kp-lv-pline' + (l % 3 === 2 ? ' w60' : '') })); a.appendChild(h('em', { text: (o.icon || '📄') + ' Fill in · Download Word / PDF' })); papers.push(a); deck.appendChild(a); });
      fan.appendChild(h('div', { class: 'kp-lv-fantext' }, [h('h2', { html: 'Ready-made <em>documents</em>' }), h('p', { text: 'CVs, visa letters, invoices, receipts and applications in English and Bangla. Type your details and download.' })]));
      fan.appendChild(deck); groups.template.parentNode.insertBefore(fan, groups.template);
      watch(fan, function (p) { var k = Math.min(1, Math.max(0, (p - .15) * 2.2)), n = papers.length; papers.forEach(function (a, i) { var o = i - (n - 1) / 2; a.style.transform = 'translate(-50%,-50%) translateX(' + (o * 88 * k) + 'px) translateY(' + (Math.abs(o) * 14 * k) + 'px) rotate(' + (o * 7 * k) + 'deg) rotateY(' + ((1 - k) * -25) + 'deg)'; a.style.zIndex = 20 - Math.abs(Math.round(o)); }); });
    }

    /* G. Huge text marquee of item names */
    var mq = h('section', { class: 'kp-lv kp-lv-marquee', 'aria-hidden': 'true' }), names = items.map(function (o) { return o.title.replace(/\s*\(.*?\)/g, ''); });
    [0, 1].forEach(function (r) { var line = h('div', { class: 'kp-lv-mline' + (r ? ' alt' : '') }), s = names.filter(function (_, i) { return i % 2 === r; }).slice(0, 18).join('  ✦  '); line.appendChild(h('span', { text: s + '  ✦  ' + s + '  ✦  ' })); mq.appendChild(line); });
    var mLines = [].slice.call(mq.children);
    watch(mq, function (p) { mLines.forEach(function (l, i) { l.firstChild.style.transform = 'translate3d(' + ((i ? -1 : 1) * (p - .5) * 40 - (i ? 0 : 30)) + '%,0,0)'; }); });
    (promise || home.lastChild).parentNode.insertBefore(mq, promise);

    /* H. Fresh tips from TipsBay (news) */
    var news = h('section', { class: 'kp-lv kp-lv-news' }); news.appendChild(h('div', { class: 'kp-lv-newshead' }, [h('h2', { html: 'Fresh <em>from</em> TipsBay' }), h('a', { class: 'kp-more', href: 'https://tipsbay.com/', target: '_blank', rel: 'noopener', text: 'Read more tips →' })]));
    var nrow = h('div', { class: 'kp-lv-nrow' }); news.appendChild(nrow);
    fetch('https://tipsbay.com/wp-json/wp/v2/posts?per_page=8&_fields=title,link,excerpt,date,categories').then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (ps) {
      if (!ps.length) throw 0; var colors = ['#1f9e93', '#d8b16a', '#6d28d9', '#ea580c', '#2563eb', '#db2777', '#15803d', '#0e7490'];
      ps.forEach(function (p, i) { var t = document.createElement('div'); t.innerHTML = p.title.rendered; var ex = document.createElement('div'); ex.innerHTML = p.excerpt.rendered;
        var a = h('a', { class: 'kp-lv-ncard', href: p.link, target: '_blank', rel: 'noopener', style: '--c:' + colors[i % colors.length] });
        a.appendChild(h('small', { text: new Date(p.date).toLocaleDateString(undefined, { day: 'numeric', month: 'short' }) })); a.appendChild(h('b', { text: t.textContent })); a.appendChild(h('p', { text: ex.textContent.trim().slice(0, 110) + '…' })); nrow.appendChild(a); });
      mq.parentNode.insertBefore(news, mq.nextSibling);
    }).catch(function () {});

    /* I. Newsletter + WhatsApp */
    var nl = h('section', { class: 'kp-lv kp-lv-news-letter', id: 'newsletter' });
    var form = h('form', { class: 'kp-lv-form' }), email = h('input', { type: 'email', required: 'required', placeholder: 'you@email.com', 'aria-label': 'Email address', autocomplete: 'email' }), hp = h('input', { type: 'text', name: 'website', tabindex: '-1', autocomplete: 'off', class: 'kp-hp', 'aria-hidden': 'true' });
    var ok = h('input', { type: 'checkbox', required: 'required', id: 'kp-nl-ok' }), msg = h('p', { class: 'kp-lv-msg', 'aria-live': 'polite' }), btn = h('button', { type: 'submit', class: 'kp-cta', text: 'Join free' });
    form.appendChild(h('div', { class: 'kp-lv-frow' }, [email, btn, hp])); form.appendChild(h('label', { class: 'kp-lv-ok', for: 'kp-nl-ok' }, [ok, ' Send me new free tools and tips. One short email a week, unsubscribe anytime.']));
    form.appendChild(msg);
    form.addEventListener('submit', function (e) { e.preventDefault(); btn.disabled = true; msg.textContent = 'Joining…';
      fetch('/wp-json/kitpearl/v1/subscribe', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: email.value, consent: ok.checked, website: hp.value, page: location.pathname }) })
        .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); }).then(function (x) { msg.textContent = x.ok ? '🎉 You are in! Check your inbox soon.' : (x.j && x.j.message) || 'Sorry, please try again.'; if (x.ok) form.reset(); })
        .catch(function () { msg.textContent = 'Sorry, something went wrong. Please try again later.'; }).then(function () { btn.disabled = false; }); });
    var wa = m.site_links && m.site_links.whatsapp;
    nl.appendChild(h('div', { class: 'kp-lv-nlbox' }, [h('h2', { html: 'New free tools, <em>every week.</em>' }), h('p', { text: 'Be the first to know when we add new tools, games and templates.' }), form,
      wa ? h('a', { class: 'kp-cta ghost kp-lv-wa', href: wa, target: '_blank', rel: 'noopener', text: '💬 Follow on WhatsApp' }) : null]));
    home.insertBefore(nl, promise ? promise.nextSibling : null);

    /* J. Giant footer marquee */
    var ft = h('section', { class: 'kp-lv kp-lv-foot', 'aria-hidden': 'true' }), fl = h('div', { class: 'kp-lv-fline' }); fl.appendChild(h('span', { text: 'KITPEARL ✦ FREE FOREVER ✦ '.repeat(6) })); ft.appendChild(fl); home.appendChild(ft);
    watch(ft, function (p) { fl.firstChild.style.transform = 'translate3d(' + (-p * 35) + '%,0,0)'; });
    if ('IntersectionObserver' in window) { var offIO = new IntersectionObserver(function (es) { es.forEach(function (e) { e.target.classList.toggle('kp-lv-off', !e.isIntersecting); }); }); [].forEach.call(home.querySelectorAll('.kp-lv'), function (x) { offIO.observe(x); }); }
    req(); setTimeout(req, 400);
  }
  if (reduce) home.classList.add('kp-lv-reduced');
  (window.KP_MANIFEST_P || fetch(BASE + 'manifest.json').then(function (r) { return r.json(); })).then(build).catch(function (e) { if (window.console) console.warn('KitPearl live sections:', e); });
})();
