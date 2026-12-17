KP.mount(function (root) {
  var h = KP.h;
  var BOTS = [['*', 'All robots'], ['Googlebot', 'Google'], ['Googlebot-Image', 'Google Images'], ['Bingbot', 'Bing'], ['DuckDuckBot', 'DuckDuckGo'], ['YandexBot', 'Yandex'], ['Baiduspider', 'Baidu'], ['GPTBot', 'OpenAI GPTBot'], ['ClaudeBot', 'Anthropic ClaudeBot'], ['Google-Extended', 'Google AI training (Google-Extended)'], ['CCBot', 'Common Crawl'], ['AhrefsBot', 'Ahrefs'], ['SemrushBot', 'Semrush']];
  var PRESET = {
    wp: { rules: [{ bot: '*', allow: '/wp-admin/admin-ajax.php', dis: '/wp-admin/\n/?s=\n/search/' }] },
    open: { rules: [{ bot: '*', allow: '', dis: '' }] },
    block: { rules: [{ bot: '*', allow: '', dis: '/' }] },
    noai: { rules: [{ bot: '*', allow: '', dis: '' }, { bot: 'GPTBot', allow: '', dis: '/' }, { bot: 'ClaudeBot', allow: '', dis: '/' }, { bot: 'Google-Extended', allow: '', dis: '/' }, { bot: 'CCBot', allow: '', dis: '/' }] }
  };
  var st = KP.store.get('robots', null) || { site: 'https://example.com', sitemap: '/sitemap.xml', delay: '', rules: JSON.parse(JSON.stringify(PRESET.wp.rules)) };
  var site = KP.input({ value: st.site, placeholder: 'https://example.com' }), sm = KP.input({ value: st.sitemap, placeholder: '/sitemap.xml (one per line allowed)' }), delay = KP.input({ type: 'number', min: 0, value: st.delay, placeholder: 'empty = none' });
  var preset = KP.select([['', 'Load a preset…'], ['wp', 'WordPress (recommended)'], ['open', 'Allow everything'], ['noai', 'Allow search, block AI crawlers'], ['block', 'Block everything (staging site)']]);
  var rulesBox = h('div'), out = h('textarea', { class: 'kp-in kp-ta', rows: 12, readonly: true, spellcheck: 'false', style: { fontFamily: 'ui-monospace,Menlo,Consolas,monospace' } }), warn = h('div');
  function abs(p) { p = p.trim(); if (!p) return ''; if (/^https?:\/\//i.test(p)) return p; return site.value.replace(/\/+$/, '') + (p[0] === '/' ? '' : '/') + p; }
  function lines(s) { return String(s || '').split(/\n/).map(function (x) { return x.trim(); }).filter(Boolean); }
  function gen() {
    st.site = site.value; st.sitemap = sm.value; st.delay = delay.value; KP.store.set('robots', st);
    var o = [], w = [];
    st.rules.forEach(function (r) {
      o.push('User-agent: ' + (r.bot || '*'));
      lines(r.allow).forEach(function (p) { o.push('Allow: ' + p); });
      var d = lines(r.dis); if (!d.length && !lines(r.allow).length) o.push('Disallow:'); d.forEach(function (p) { o.push('Disallow: ' + p); });
      if (delay.value && r.bot !== 'Googlebot') o.push('Crawl-delay: ' + delay.value);
      o.push('');
      if (r.bot === '*' && d.indexOf('/') >= 0) w.push('All robots are blocked from the whole site. Use this only for a private or staging site.');
      lines(r.dis).concat(lines(r.allow)).forEach(function (p) { if (p[0] !== '/' && p[0] !== '*') w.push('Paths should start with "/": ' + p); });
    });
    lines(sm.value).forEach(function (s) { o.push('Sitemap: ' + abs(s)); });
    if (delay.value) w.push('Google ignores Crawl-delay; Bing and Yandex follow it.');
    out.value = o.join('\n').trim() + '\n';
    warn.innerHTML = ''; w.forEach(function (x) { warn.appendChild(h('p', { class: 'kp-note', text: '⚠ ' + x })); });
  }
  function draw() {
    rulesBox.innerHTML = '';
    st.rules.forEach(function (r, i) {
      var bot = KP.select(BOTS.map(function (b) { return [b[0], b[1] + (b[0] === '*' ? ' (*)' : ' (' + b[0] + ')')]; }));
      if (!BOTS.some(function (b) { return b[0] === r.bot; })) bot.appendChild(h('option', { value: r.bot, text: r.bot }));
      bot.value = r.bot;
      var al = h('textarea', { class: 'kp-in kp-ta', rows: 3, placeholder: '/public/' }), di = h('textarea', { class: 'kp-in kp-ta', rows: 3, placeholder: '/private/\n/cart/' });
      al.value = r.allow; di.value = r.dis;
      bot.onchange = function () { r.bot = bot.value; gen(); }; al.oninput = function () { r.allow = al.value; gen(); }; di.oninput = function () { r.dis = di.value; gen(); };
      rulesBox.appendChild(h('div', { class: 'kp-box' }, [KP.row([KP.field('Robot (User-agent)', bot), st.rules.length > 1 ? KP.btn('Remove', function () { st.rules.splice(i, 1); draw(); }, 'ghost') : null]),
        KP.row([KP.field('Allow (one path per line)', al), KP.field('Disallow (one path per line)', di)])]));
    });
    gen();
  }
  preset.onchange = function () { if (!preset.value) return; st.rules = JSON.parse(JSON.stringify(PRESET[preset.value].rules)); preset.value = ''; draw(); };
  [site, sm, delay].forEach(function (e) { e.addEventListener('input', gen); });
  root.appendChild(KP.row([KP.field('Website address', site), KP.field('Sitemap', sm), KP.field('Crawl-delay (seconds)', delay)]));
  root.appendChild(KP.row([KP.field('Preset', preset)]));
  root.appendChild(rulesBox);
  root.appendChild(KP.row([KP.btn('+ Add rule for another robot', function () { st.rules.push({ bot: 'Googlebot', allow: '', dis: '' }); draw(); }, 'ghost')]));
  root.appendChild(h('h3', { text: 'Your robots.txt' })); root.appendChild(out); root.appendChild(warn);
  var cb = KP.btn('Copy', function () { KP.copy(out.value, cb); });
  root.appendChild(KP.row([cb, KP.btn('⬇ Download robots.txt', function () { KP.download(out.value, 'robots.txt', 'text/plain'); }, 'ghost')]));
  root.appendChild(h('p', { class: 'kp-note', text: 'Upload the file to the top folder of your site so it opens at https://yoursite.com/robots.txt. robots.txt asks well-behaved robots not to crawl pages; it does not hide or protect them.' }));
  draw();
});
