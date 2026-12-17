KP.mount(function (root) {
  var h = KP.h, SRC = 'https://cdn.jsdelivr.net/npm/world-countries@5.1.0/dist/countries.json', data = [], sortK = 'code', dir = 1;
  var q = KP.input({ type: 'search', placeholder: 'Search a currency, code, symbol or country…', 'aria-label': 'Search' }), region = KP.select([['', 'All regions'], ['Africa', 'Africa'], ['Americas', 'Americas'], ['Asia', 'Asia'], ['Europe', 'Europe'], ['Oceania', 'Oceania']]);
  var count = h('p', { class: 'kp-note' }), wrap = h('div', { style: { overflowX: 'auto', maxHeight: '70vh', overflowY: 'auto' } }), detail = h('div');
  function filtered() {
    var s = q.value.trim().toLowerCase();
    return data.filter(function (r) {
      if (region.value && r.regions.indexOf(region.value) < 0) return false;
      return !s || [r.code, r.name, r.symbol, r.countries.map(function (c) { return c.name; }).join(' ')].join(' ').toLowerCase().indexOf(s) >= 0;
    }).sort(function (a, b) { return (sortK === 'n' ? a.countries.length - b.countries.length : String(a[sortK]).localeCompare(String(b[sortK]))) * dir; });
  }
  function draw() {
    var rows = filtered(), t = h('table', { class: 'kp-table kp-dt' }), C = [['code', 'Code'], ['name', 'Currency'], ['symbol', 'Symbol'], ['n', 'Used in']];
    t.appendChild(h('tr', {}, C.map(function (c) { return h('th', { text: c[1] + (sortK === c[0] ? (dir > 0 ? ' ▲' : ' ▼') : ''), style: { cursor: 'pointer', whiteSpace: 'nowrap' }, onclick: function () { if (sortK === c[0]) dir = -dir; else { sortK = c[0]; dir = c[0] === 'n' ? -1 : 1; } draw(); } }); })));
    rows.forEach(function (r) {
      var used = r.countries.slice(0, 4).map(function (c) { return c.flag + ' ' + c.name; }).join(', ') + (r.countries.length > 4 ? ' and ' + (r.countries.length - 4) + ' more' : '');
      t.appendChild(h('tr', { style: { cursor: 'pointer' }, onclick: function () { show(r); } }, [h('td', {}, [h('b', { text: r.code })]), h('td', { text: r.name }), h('td', { text: r.symbol, style: { fontSize: '1.1rem' } }), h('td', { text: used })]));
    });
    wrap.innerHTML = ''; wrap.appendChild(t); count.textContent = rows.length + ' of ' + data.length + ' currencies. Tap a row to see every country that uses it.';
  }
  function show(r) {
    detail.innerHTML = '';
    var cb = KP.btn('Copy code', function () { KP.copy(r.code, cb); }, 'ghost'), sb = KP.btn('Copy symbol', function () { KP.copy(r.symbol, sb); }, 'ghost');
    detail.appendChild(h('div', { class: 'kp-box' }, [h('h3', { text: r.code + ' – ' + r.name + (r.symbol ? ' (' + r.symbol + ')' : ''), style: { marginTop: 0 } }),
      h('p', { text: 'Used in ' + r.countries.length + (r.countries.length === 1 ? ' country or territory:' : ' countries and territories:') }),
      h('p', { text: r.countries.map(function (c) { return c.flag + ' ' + c.name; }).join(' · ') }), KP.row([cb, sb, KP.btn('Close', function () { detail.innerHTML = ''; }, 'ghost')])]));
    detail.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
  [q, region].forEach(function (e) { e.addEventListener('input', draw); e.addEventListener('change', draw); });
  root.appendChild(KP.row([KP.field('Search', q), KP.field('Region', region)]));
  root.appendChild(KP.row([KP.btn('⬇ Download CSV', function () { KP.download('\uFEFFcode,name,symbol,countries\n' + filtered().map(function (r) { return [r.code, '"' + r.name.replace(/"/g, '""') + '"', '"' + r.symbol.replace(/"/g, '""') + '"', '"' + r.countries.map(function (c) { return c.cca2; }).join(' ') + '"'].join(','); }).join('\n') + '\n', 'world-currencies.csv', 'text/csv'); }, 'ghost'),
    KP.btn('⬇ Download JSON', function () { KP.download(JSON.stringify(filtered().map(function (r) { return { code: r.code, name: r.name, symbol: r.symbol, countries: r.countries.map(function (c) { return c.cca2; }) }; }), null, 1), 'world-currencies.json', 'application/json'); }, 'ghost')]));
  root.appendChild(count); root.appendChild(detail); root.appendChild(wrap);
  root.appendChild(h('p', { class: 'kp-note', html: 'Data: <a href="https://github.com/mledoze/countries" rel="noopener">mledoze/countries</a> (npm package world-countries 5.1.0), used under the <a href="https://opendatacommons.org/licenses/odbl/1-0/" rel="noopener">Open Database License (ODbL) 1.0</a>. Codes follow ISO 4217. This list shows currencies in everyday use in each country and territory; it does not show exchange rates.' }));
  count.textContent = 'Loading…';
  fetch(SRC).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (j) {
    var m = {};
    j.forEach(function (c) { Object.keys(c.currencies || {}).forEach(function (k) {
      var x = c.currencies[k], e = m[k] || (m[k] = { code: k, name: x.name, symbol: x.symbol || '', countries: [], regions: [] });
      if (!e.symbol && x.symbol) e.symbol = x.symbol;
      e.countries.push({ name: c.name.common, flag: c.flag || '', cca2: c.cca2 }); if (e.regions.indexOf(c.region) < 0) e.regions.push(c.region);
    }); });
    data = Object.keys(m).map(function (k) { m[k].countries.sort(function (a, b) { return a.name.localeCompare(b.name); }); return m[k]; });
    draw();
  }).catch(function () { count.textContent = 'Sorry, the data could not be loaded. Check your connection and refresh the page.'; });
});
