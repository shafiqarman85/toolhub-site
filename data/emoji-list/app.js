KP.mount(function (root) {
  var h = KP.h, SRC = 'https://cdn.jsdelivr.net/npm/unicode-emoji-json@0.8.0/data-by-group.json', groups = [], all = [], cur = '', recent = KP.store.get('emoji-recent', []);
  var q = KP.input({ type: 'search', placeholder: 'Search emoji: heart, cat, flag bangladesh, laugh…', 'aria-label': 'Search emoji' });
  var tabs = h('div', { class: 'kp-chips', style: { display: 'flex', flexWrap: 'wrap', gap: '6px', margin: '10px 0' } }), grid = h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(52px,1fr))', gap: '4px', maxHeight: '60vh', overflowY: 'auto' } });
  var info = h('div', { class: 'kp-box', style: { display: 'flex', gap: '16px', alignItems: 'center', minHeight: '84px' } }, [h('span', { text: 'Tap any emoji to copy it.', class: 'kp-note' })]);
  var count = h('p', { class: 'kp-note' }), rec = h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: '4px' } });
  function cps(e) { return Array.from(e).map(function (c) { return 'U+' + c.codePointAt(0).toString(16).toUpperCase().padStart(4, '0'); }).join(' '); }
  function show(it) {
    info.innerHTML = '';
    info.appendChild(h('span', { text: it.emoji, style: { fontSize: '3.4rem', lineHeight: 1 } }));
    info.appendChild(h('div', {}, [h('b', { text: it.name.charAt(0).toUpperCase() + it.name.slice(1) }), h('div', { class: 'kp-note', text: cps(it.emoji) + ' · :' + it.slug + ': · Emoji ' + it.emoji_version + ' · ' + it.group + (it.skin_tone_support ? ' · supports skin tones' : '') }),
      KP.row([KP.btn('Copy emoji', function (ev) { KP.copy(it.emoji, ev.target); }, 'ghost'), KP.btn('Copy code', function (ev) { KP.copy(cps(it.emoji), ev.target); }, 'ghost'), KP.btn('Copy HTML', function (ev) { KP.copy(Array.from(it.emoji).map(function (c) { return '&#x' + c.codePointAt(0).toString(16).toUpperCase() + ';'; }).join(''), ev.target); }, 'ghost')])]));
  }
  function pick(it) { KP.copy(it.emoji); show(it); recent = [it.emoji].concat(recent.filter(function (e) { return e !== it.emoji; })).slice(0, 24); KP.store.set('emoji-recent', recent); drawRecent(); }
  function cell(it) { return h('button', { type: 'button', text: it.emoji, title: it.name, 'aria-label': it.name, style: { fontSize: '1.8rem', padding: '6px 0', border: '0', borderRadius: '10px', background: 'transparent', cursor: 'pointer' }, onclick: function () { pick(it); }, onmouseenter: function () { show(it); } }); }
  function drawRecent() { rec.innerHTML = ''; var map = {}; all.forEach(function (i) { map[i.emoji] = i; }); recent.forEach(function (e) { if (map[e]) rec.appendChild(cell(map[e])); }); rec.parentNode && (rec.parentNode.style.display = recent.length ? '' : 'none'); }
  function draw() {
    var s = q.value.trim().toLowerCase(), list = s ? all.filter(function (i) { return (i.name + ' ' + i.slug + ' ' + i.group).toLowerCase().indexOf(s) >= 0 || i.emoji === s; }) : all.filter(function (i) { return !cur || i.group === cur; });
    grid.innerHTML = ''; var frag = document.createDocumentFragment(); list.forEach(function (i) { frag.appendChild(cell(i)); }); grid.appendChild(frag);
    count.textContent = list.length + ' emoji' + (s ? ' found' : cur ? ' in ' + cur : ' in total') + '.';
    [].forEach.call(tabs.children, function (b) { b.classList.toggle('on', b.getAttribute('data-g') === cur && !s); b.style.background = b.classList.contains('on') ? 'var(--kp-acc)' : ''; b.style.color = b.classList.contains('on') ? '#fff' : ''; });
  }
  function csv() { return 'emoji,name,group,codepoints,emoji_version,skin_tones\n' + all.map(function (i) { return [i.emoji, '"' + i.name.replace(/"/g, '""') + '"', '"' + i.group + '"', cps(i.emoji), i.emoji_version, i.skin_tone_support ? 'yes' : 'no'].join(','); }).join('\n'); }
  q.addEventListener('input', draw);
  root.appendChild(q); root.appendChild(tabs); root.appendChild(info);
  root.appendChild(h('div', { style: { display: 'none' } }, [h('small', { text: 'Recently copied' }), rec]));
  root.appendChild(count); root.appendChild(grid);
  root.appendChild(KP.row([KP.btn('⬇ CSV', function () { KP.download('\ufeff' + csv(), 'emoji-list.csv', 'text/csv'); }, 'ghost'), KP.btn('⬇ JSON', function () { KP.download(JSON.stringify(all, null, 1), 'emoji-list.json', 'application/json'); }, 'ghost')]));
  root.appendChild(h('small', { html: 'Source: <a href="https://unicode.org/emoji/charts/emoji-list.html" rel="noopener">Unicode emoji list</a> (© Unicode, Inc., <a href="https://www.unicode.org/license.txt" rel="noopener">Unicode License</a>), via the <a href="https://github.com/muan/unicode-emoji-json" rel="noopener">unicode-emoji-json</a> 0.8.0 package (MIT). How an emoji looks depends on your device.' }));
  grid.appendChild(h('p', { class: 'kp-loading', text: 'Loading emoji…' }));
  fetch(SRC).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (g) {
    groups = g; g.forEach(function (gr) { gr.emojis.forEach(function (e) { e.group = gr.name; all.push(e); }); });
    tabs.appendChild(h('button', { type: 'button', class: 'kp-btn ghost', 'data-g': '', text: 'All', onclick: function () { cur = ''; q.value = ''; draw(); } }));
    g.forEach(function (gr) { tabs.appendChild(h('button', { type: 'button', class: 'kp-btn ghost', 'data-g': gr.name, text: gr.emojis[0].emoji + ' ' + gr.name, onclick: function () { cur = gr.name; q.value = ''; draw(); } })); });
    cur = g[0].name; drawRecent(); draw();
  }).catch(function () { grid.innerHTML = ''; grid.appendChild(h('p', { class: 'kp-err', text: 'The emoji list could not load. Please check your connection and refresh the page.' })); });
});
