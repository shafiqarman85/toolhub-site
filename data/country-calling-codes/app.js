KP.mount(function (root) {
  var h = KP.h, SRC = 'https://cdn.jsdelivr.net/npm/world-countries@5.1.0/dist/countries.json', data = [], sortK = 'name', dir = 1;
  function code(idd) {
    if (!idd || !idd.root) return { label: '', main: '' };
    var s = idd.suffixes || [], r = idd.root;
    if (!s.length) return { label: r, main: r };
    if (s.length === 1) return { label: r === '+1' ? '+1 ' + s[0] : r + s[0], main: r + s[0] };
    if (r === '+1') return s.length <= 4 ? { label: '+1 ' + s.join(' / '), main: '+1' } : { label: '+1', main: '+1' };
    if (s.every(function (x) { return x.length === 1; })) return { label: r, main: r };
    return { label: s.map(function (x) { return r + x; }).join(' / '), main: r + s[0] };
  }
  var q = KP.input({ type: 'search', placeholder: 'Search a country or a code like 880 or +44…', 'aria-label': 'Search' }), region = KP.select([['', 'All regions'], ['Africa', 'Africa'], ['Americas', 'Americas'], ['Asia', 'Asia'], ['Europe', 'Europe'], ['Oceania', 'Oceania']]);
  var count = h('p', { class: 'kp-note' }), wrap = h('div', { style: { overflowX: 'auto', maxHeight: '70vh', overflowY: 'auto' } });
  var from = KP.select([]), to = KP.select([]), num = KP.input({ placeholder: 'e.g. 01712 345678', inputmode: 'tel' }), dial = h('div', { class: 'kp-box' });
  function filtered() {
    var s = q.value.trim().toLowerCase().replace(/^00/, '+'), digits = s.replace(/[^\d]/g, '');
    return data.filter(function (r) {
      if (region.value && r.region !== region.value) return false; if (!s) return true;
      if (digits && /^[+\d\s]+$/.test(s)) return r.code.replace(/[^\d/]/g, '').split('/').some(function (x) { return x.indexOf(digits) === 0; }) || r.main.replace('+', '').indexOf(digits) === 0;
      return (r.name + ' ' + r.official + ' ' + r.cca2 + ' ' + r.cca3 + ' ' + r.capital).toLowerCase().indexOf(s) >= 0;
    }).sort(function (a, b) { return (sortK === 'code' ? (parseInt(a.main.replace(/\D/g, ''), 10) || 1e9) - (parseInt(b.main.replace(/\D/g, ''), 10) || 1e9) : String(a[sortK]).localeCompare(String(b[sortK]))) * dir; });
  }
  function draw() {
    var rows = filtered(), t = h('table', { class: 'kp-table kp-dt' }), C = [['flag', ''], ['name', 'Country or territory'], ['code', 'Calling code'], ['cca2', 'ISO'], ['region', 'Region'], ['capital', 'Capital']];
    t.appendChild(h('tr', {}, C.map(function (c) { return h('th', { text: c[1] + (sortK === c[0] ? (dir > 0 ? ' ▲' : ' ▼') : ''), style: { cursor: 'pointer', whiteSpace: 'nowrap' }, onclick: c[0] === 'flag' ? null : function () { if (sortK === c[0]) dir = -dir; else { sortK = c[0]; dir = 1; } draw(); } }); })));
    rows.forEach(function (r) {
      var b = h('button', { type: 'button', class: 'kp-btn ghost', text: r.code || '—', style: { padding: '3px 10px', fontSize: '.95rem' }, title: 'Copy', onclick: function () { KP.copy(r.main, b); } });
      t.appendChild(h('tr', {}, [h('td', { text: r.flag }), h('td', { text: r.name }), h('td', {}, [b]), h('td', { text: r.cca2 }), h('td', { text: r.region }), h('td', { text: r.capital })]));
    });
    wrap.innerHTML = ''; wrap.appendChild(t); count.textContent = rows.length + ' of ' + data.length + ' countries and territories. Tap a code to copy it.';
  }
  function dialer() {
    var a = data[+from.value], b = data[+to.value]; if (!a || !b) return;
    var n = num.value.replace(/[^\d]/g, ''), cc = b.main.replace('+', ''), local = n.replace(/^0+/, '');
    if (n && n.indexOf(cc) === 0 && n.length > cc.length + 6) local = n.slice(cc.length);
    var exit = a.main === '+1' ? '011' : a.cca2 === 'JP' ? '010' : a.cca2 === 'AU' ? '0011' : '00';
    dial.innerHTML = '';
    if (a.cca2 === b.cca2) { dial.appendChild(h('p', { text: 'Calling inside ' + b.name + '? Dial the number as it is, usually with the leading 0.' })); return; }
    dial.appendChild(h('div', { class: 'kp-big', text: '+' + cc + ' ' + (local || 'number') }));
    dial.appendChild(h('p', { text: 'From a mobile phone in ' + a.name + ', dial +' + cc + ' then the number without its leading 0. From a landline you may need the exit code ' + exit + ' instead of the + sign: ' + exit + ' ' + cc + ' ' + (local || 'number') + '.' }));
    dial.appendChild(h('small', { text: 'Exit codes and trunk prefixes vary in a few countries (for example Italy keeps the leading 0). Check with your phone company if a call does not connect.' }));
  }
  [q, region].forEach(function (e) { e.addEventListener('input', draw); e.addEventListener('change', draw); });
  [from, to, num].forEach(function (e) { e.addEventListener('input', dialer); e.addEventListener('change', dialer); });
  root.appendChild(KP.row([KP.field('Search', q), KP.field('Region', region)]));
  root.appendChild(h('h3', { text: 'How to dial abroad' }));
  root.appendChild(KP.row([KP.field('I am calling from', from), KP.field('Calling to', to), KP.field('Phone number', num)]));
  root.appendChild(dial);
  root.appendChild(KP.row([KP.btn('⬇ Download CSV', function () { KP.download('\uFEFFcountry,iso2,iso3,calling_code,region\n' + filtered().map(function (r) { return ['"' + r.name.replace(/"/g, '""') + '"', r.cca2, r.cca3, '"' + r.code + '"', r.region].join(','); }).join('\n') + '\n', 'country-calling-codes.csv', 'text/csv'); }, 'ghost'), KP.btn('⬇ Download JSON', function () { KP.download(JSON.stringify(filtered().map(function (r) { return { country: r.name, iso2: r.cca2, iso3: r.cca3, calling_code: r.code, region: r.region }; }), null, 1), 'country-calling-codes.json', 'application/json'); }, 'ghost')]));
  root.appendChild(count); root.appendChild(wrap);
  root.appendChild(h('p', { class: 'kp-note', html: 'Data: <a href="https://github.com/mledoze/countries" rel="noopener">mledoze/countries</a> (npm package world-countries 5.1.0), used under the <a href="https://opendatacommons.org/licenses/odbl/1-0/" rel="noopener">Open Database License (ODbL) 1.0</a>. Calling codes follow the ITU-T E.164 plan. Country names do not express any political opinion.' }));
  count.textContent = 'Loading…';
  fetch(SRC).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (j) {
    data = j.filter(function (c) { return c.idd && c.idd.root; }).map(function (c) { var k = code(c.idd); return { flag: c.flag || '', name: c.name.common, official: c.name.official, cca2: c.cca2, cca3: c.cca3, region: c.region, capital: (c.capital || []).join(', '), code: k.label, main: k.main }; })
      .sort(function (a, b) { return a.name.localeCompare(b.name); });
    data.forEach(function (r, i) { from.appendChild(h('option', { value: i, text: r.flag + ' ' + r.name + ' (' + r.main + ')' })); to.appendChild(h('option', { value: i, text: r.flag + ' ' + r.name + ' (' + r.main + ')' })); });
    var gb = data.findIndex(function (r) { return r.cca2 === 'GB'; }), bd = data.findIndex(function (r) { return r.cca2 === 'BD'; });
    from.value = gb; to.value = bd; draw(); dialer();
  }).catch(function () { count.textContent = 'Sorry, the data could not be loaded. Check your connection and refresh the page.'; });
});
