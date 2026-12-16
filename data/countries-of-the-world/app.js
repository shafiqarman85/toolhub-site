KP.mount(function (root) {
  var h = KP.h, SRC = 'https://cdn.jsdelivr.net/npm/world-countries@5.1.0/dist/countries.json', data = [], sortK = 'name', dir = 1;
  var q = KP.input({ type: 'search', placeholder: 'Search country, capital, currency, code…', 'aria-label': 'Search' });
  var region = KP.select([['', 'All regions'], ['Africa', 'Africa'], ['Americas', 'Americas'], ['Asia', 'Asia'], ['Europe', 'Europe'], ['Oceania', 'Oceania'], ['Antarctic', 'Antarctic']]);
  var only = KP.select([['', 'All countries and territories'], ['un', 'UN member states only'], ['ind', 'Independent only']]);
  var count = h('p', { class: 'kp-note' }), wrap = h('div', { style: { overflowX: 'auto', maxHeight: '70vh', overflowY: 'auto' } }), detail = h('div');
  var COLS = [['flag', ''], ['name', 'Country'], ['capital', 'Capital'], ['region', 'Region'], ['cca2', 'ISO2'], ['cca3', 'ISO3'], ['call', 'Calling code'], ['cur', 'Currency'], ['area', 'Area (km²)']];
  function row(c) {
    var cur = Object.keys(c.currencies || {}).map(function (k) { return k + ' – ' + c.currencies[k].name + (c.currencies[k].symbol ? ' (' + c.currencies[k].symbol + ')' : ''); }).join('; ');
    var idd = c.idd || {}, call = idd.root ? (idd.suffixes && idd.suffixes.length === 1 ? idd.root + idd.suffixes[0] : idd.root) : '';
    return { flag: c.flag || '', name: c.name.common, official: c.name.official, capital: (c.capital || []).join(', '), region: c.region, sub: c.subregion || '', cca2: c.cca2, cca3: c.cca3, ccn3: c.ccn3 || '', call: call, cur: cur,
      area: c.area > 0 ? c.area : '', lang: Object.values(c.languages || {}).join(', '), tld: (c.tld || []).join(' '), un: !!c.unMember, ind: !!c.independent, land: !!c.landlocked, borders: (c.borders || []).join(', '), demonym: c.demonyms && c.demonyms.eng ? c.demonyms.eng.m : '' };
  }
  function filtered() {
    var s = q.value.trim().toLowerCase();
    return data.filter(function (r) {
      if (region.value && r.region !== region.value) return false; if (only.value === 'un' && !r.un) return false; if (only.value === 'ind' && !r.ind) return false;
      return !s || [r.name, r.official, r.capital, r.cca2, r.cca3, r.call, r.cur, r.sub, r.lang].join(' ').toLowerCase().indexOf(s) >= 0;
    }).sort(function (a, b) { var x = a[sortK], y = b[sortK]; if (sortK === 'area') return ((+x || 0) - (+y || 0)) * dir; return String(x).localeCompare(String(y)) * dir; });
  }
  function draw() {
    var rows = filtered(), t = h('table', { class: 'kp-table kp-dt' }), tr = h('tr');
    COLS.forEach(function (c) { tr.appendChild(h('th', { text: c[1] + (sortK === c[0] ? (dir > 0 ? ' ▲' : ' ▼') : ''), style: { cursor: c[0] === 'flag' ? '' : 'pointer', whiteSpace: 'nowrap' }, onclick: c[0] === 'flag' ? null : function () { if (sortK === c[0]) dir = -dir; else { sortK = c[0]; dir = 1; } draw(); } })); });
    t.appendChild(tr);
    rows.forEach(function (r) {
      var x = h('tr', { style: { cursor: 'pointer' }, onclick: function () { show(r); } });
      COLS.forEach(function (c) { x.appendChild(h('td', { text: c[0] === 'area' && r.area ? KP.fmt(r.area, 0) : r[c[0]] })); });
      t.appendChild(x);
    });
    wrap.innerHTML = ''; wrap.appendChild(t); count.textContent = rows.length + ' of ' + data.length + ' countries and territories. Tap a row for details; tap a heading to sort.';
  }
  function show(r) {
    detail.innerHTML = '';
    var L = [['Official name', r.official], ['Capital', r.capital], ['Region', r.region + (r.sub ? ' · ' + r.sub : '')], ['ISO 3166 codes', r.cca2 + ' / ' + r.cca3 + (r.ccn3 ? ' / ' + r.ccn3 : '')], ['Calling code', r.call], ['Currency', r.cur], ['Languages', r.lang], ['Internet domain', r.tld], ['People are called', r.demonym], ['Area', r.area ? KP.fmt(r.area, 0) + ' km²' : '—'], ['Landlocked', r.land ? 'Yes' : 'No'], ['UN member', r.un ? 'Yes' : 'No'], ['Borders (ISO3)', r.borders || 'None']];
    detail.appendChild(h('div', { class: 'kp-box' }, [h('h3', { text: r.flag + ' ' + r.name, style: { marginTop: 0 } }), h('table', { class: 'kp-table' }, L.map(function (x) { return h('tr', {}, [h('th', { text: x[0] }), h('td', { text: x[1] || '—' })]); })), KP.btn('Close', function () { detail.innerHTML = ''; }, 'ghost')]));
    detail.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
  function csv() {
    var K = ['name', 'official', 'capital', 'region', 'sub', 'cca2', 'cca3', 'ccn3', 'call', 'cur', 'lang', 'tld', 'area', 'un', 'ind'];
    var lines = [K.join(',')].concat(filtered().map(function (r) { return K.map(function (k) { var s = String(r[k]); return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; }).join(','); }));
    KP.download('\uFEFF' + lines.join('\n') + '\n', 'countries.csv', 'text/csv');
  }
  [q, region, only].forEach(function (e) { e.addEventListener('input', draw); e.addEventListener('change', draw); });
  root.appendChild(KP.row([KP.field('Search', q), KP.field('Region', region), KP.field('Show', only)]));
  root.appendChild(KP.row([KP.btn('⬇ Download CSV', csv), KP.btn('⬇ Download JSON', function () { KP.download(JSON.stringify(filtered(), null, 1), 'countries.json', 'application/json'); }, 'ghost')]));
  root.appendChild(count); root.appendChild(detail); root.appendChild(wrap);
  root.appendChild(h('p', { class: 'kp-note', html: 'Data: <a href="https://github.com/mledoze/countries" rel="noopener">mledoze/countries</a> (npm package world-countries 5.1.0), made available under the <a href="https://opendatacommons.org/licenses/odbl/1-0/" rel="noopener">Open Database License (ODbL) 1.0</a>. Country names and borders follow ISO 3166 and do not express any political opinion.' }));
  count.textContent = 'Loading country data…';
  fetch(SRC).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (j) { data = j.map(row); draw(); })
    .catch(function () { count.textContent = 'Sorry, the country data could not be loaded. Check your connection and refresh the page.'; });
});
