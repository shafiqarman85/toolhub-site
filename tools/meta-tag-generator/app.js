KP.mount(function (root) {
  var h = KP.h, esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var saved = KP.store.get('metagen', {});
  function inp(k, ph, def) { var i = KP.input({ placeholder: ph }); i.value = saved[k] != null ? saved[k] : (def || ''); i.dataset.k = k; return i; }
  var title = inp('title', 'Page title', 'Free Online Tools – KitPearl'), desc = h('textarea', { class: 'kp-in kp-ta', rows: 3, placeholder: 'Short description of the page' });
  desc.value = saved.desc != null ? saved.desc : 'Fast, free tools that run in your browser. No sign-up, nothing uploaded.'; desc.dataset.k = 'desc';
  var url = inp('url', 'https://example.com/page/'), image = inp('image', 'https://example.com/share-image.jpg'), site = inp('site', 'Site name'), author = inp('author', 'Author (optional)');
  var tw = inp('tw', '@yourhandle (optional)'), kw = inp('kw', 'keywords, comma, separated (optional)'), lang = inp('lang', 'en', 'en'), color = KP.input({ type: 'color', value: saved.color || '#1f9e93' }); color.dataset.k = 'color';
  var robots = KP.select([['index, follow', 'Index and follow (normal)'], ['noindex, follow', 'Do not index, follow links'], ['index, nofollow', 'Index, do not follow links'], ['noindex, nofollow', 'Hide from search engines']]); robots.value = saved.robots || 'index, follow'; robots.dataset.k = 'robots';
  var type = KP.select([['website', 'website'], ['article', 'article'], ['product', 'product'], ['profile', 'profile']]); type.value = saved.type || 'website'; type.dataset.k = 'type';
  var tc = h('small'), dc = h('small'), out = h('textarea', { class: 'kp-in kp-ta', rows: 16, readonly: true, spellcheck: false }), serp = h('div', { class: 'kp-box', style: { fontFamily: 'Arial, sans-serif' } });
  var all = [title, desc, url, image, site, author, tw, kw, lang, color, robots, type];
  function run() {
    all.forEach(function (e) { saved[e.dataset.k] = e.value; }); KP.store.set('metagen', saved);
    var t = title.value.trim(), d = desc.value.trim(), L = [];
    tc.textContent = t.length + ' characters' + (t.length > 60 ? ' – may be cut off in Google (aim for 50–60)' : ''); tc.style.color = t.length > 60 ? '#c2410c' : '';
    dc.textContent = d.length + ' characters' + (d.length > 160 ? ' – may be cut off (aim for 120–160)' : ''); dc.style.color = d.length > 160 ? '#c2410c' : '';
    L.push('<!-- Primary meta tags -->', '<meta charset="utf-8">', '<meta name="viewport" content="width=device-width, initial-scale=1">', '<title>' + esc(t) + '</title>', '<meta name="description" content="' + esc(d) + '">');
    if (kw.value.trim()) L.push('<meta name="keywords" content="' + esc(kw.value.trim()) + '">');
    if (author.value.trim()) L.push('<meta name="author" content="' + esc(author.value.trim()) + '">');
    L.push('<meta name="robots" content="' + robots.value + '">');
    if (url.value.trim()) L.push('<link rel="canonical" href="' + esc(url.value.trim()) + '">');
    L.push('<meta name="theme-color" content="' + color.value + '">', '', '<!-- Open Graph (Facebook, WhatsApp, LinkedIn) -->', '<meta property="og:type" content="' + type.value + '">', '<meta property="og:title" content="' + esc(t) + '">', '<meta property="og:description" content="' + esc(d) + '">');
    if (url.value.trim()) L.push('<meta property="og:url" content="' + esc(url.value.trim()) + '">');
    if (image.value.trim()) L.push('<meta property="og:image" content="' + esc(image.value.trim()) + '">');
    if (site.value.trim()) L.push('<meta property="og:site_name" content="' + esc(site.value.trim()) + '">');
    if (lang.value.trim()) L.push('<meta property="og:locale" content="' + esc(lang.value.trim().replace('-', '_')) + '">');
    L.push('', '<!-- X / Twitter -->', '<meta name="twitter:card" content="' + (image.value.trim() ? 'summary_large_image' : 'summary') + '">', '<meta name="twitter:title" content="' + esc(t) + '">', '<meta name="twitter:description" content="' + esc(d) + '">');
    if (image.value.trim()) L.push('<meta name="twitter:image" content="' + esc(image.value.trim()) + '">');
    if (tw.value.trim()) L.push('<meta name="twitter:site" content="' + esc(tw.value.trim()) + '">');
    out.value = L.join('\n');
    serp.innerHTML = '';
    serp.appendChild(h('div', { style: { color: '#202124', fontSize: '.85rem' }, text: url.value.trim() || 'https://example.com' }));
    serp.appendChild(h('div', { style: { color: '#1a0dab', fontSize: '1.2rem', margin: '2px 0' }, text: t.length > 60 ? t.slice(0, 58) + '…' : t || 'Page title' }));
    serp.appendChild(h('div', { style: { color: '#4d5156', fontSize: '.9rem' }, text: d.length > 160 ? d.slice(0, 157) + '…' : d || 'Description' }));
  }
  all.forEach(function (e) { e.addEventListener('input', run); e.addEventListener('change', run); });
  root.appendChild(KP.field('Title', title)); root.appendChild(tc);
  root.appendChild(KP.field('Description', desc)); root.appendChild(dc);
  root.appendChild(KP.row([KP.field('Page URL', url), KP.field('Share image URL (1200×630)', image)]));
  root.appendChild(KP.row([KP.field('Site name', site), KP.field('Author', author), KP.field('X / Twitter', tw)]));
  root.appendChild(KP.row([KP.field('Keywords', kw), KP.field('Language', lang), KP.field('Page type', type), KP.field('Robots', robots), KP.field('Theme colour', color)]));
  root.appendChild(h('b', { text: 'Google preview' })); root.appendChild(serp);
  root.appendChild(KP.field('Your meta tags', out));
  root.appendChild(KP.row([KP.btn('Copy tags', function (ev) { KP.copy(out.value, ev.target); }), KP.btn('Reset', function () { KP.store.set('metagen', {}); location.reload(); }, 'ghost')]));
  run();
});
