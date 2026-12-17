KP.mount(function (root) {
  var h = KP.h, data = [], byCode = {}, sortK = 0, dir = 1, DN = null;
  try { DN = new Intl.DisplayNames(['en'], { type: 'region' }); } catch (e) {}
  function cn(c) { try { return DN ? DN.of(c) : c; } catch (e) { return c; } }
  var q = KP.input({ type: 'search', placeholder: 'Search by code (DAC), airport, city or country…', 'aria-label': 'Search airports' });
  var country = KP.select([['', 'All countries']]), size = KP.select([['', 'Large and medium'], ['L', 'Large airports only'], ['M', 'Medium airports only']]);
  var count = h('p', { class: 'kp-note' }), wrap = h('div', { style: { overflowX: 'auto', maxHeight: '65vh', overflowY: 'auto' } });
  var a1 = KP.input({ placeholder: 'From, e.g. DAC', maxlength: 3, style: { textTransform: 'uppercase' } }), a2 = KP.input({ placeholder: 'To, e.g. LHR', maxlength: 3, style: { textTransform: 'uppercase' } }), dist = KP.out();
  function km(a, b) { var R = Math.PI / 180, p1 = a[6] * R, p2 = b[6] * R, dp = p2 - p1, dl = (b[7] - a[7]) * R, x = Math.sin(dp / 2) * Math.sin(dp / 2) + Math.cos(p1) * Math.cos(p2) * Math.sin(dl / 2) * Math.sin(dl / 2); return 6371 * 2 * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x)); }
  function calc() {
    var x = byCode[a1.value.trim().toUpperCase()], y = byCode[a2.value.trim().toUpperCase()]; dist.innerHTML = '';
    if (!a1.value || !a2.value) { dist.textContent = 'Type two IATA airport codes to see the flight distance.'; return; }
    if (!x || !y) { dist.textContent = 'Airport code not found. Use a three-letter IATA code such as DAC, CGP, DXB or LHR.'; return; }
    var d = km(x, y), hrs = d / 800 + 0.5;
    dist.appendChild(h('div', { text: KP.fmt(d, 0) + ' km · ' + KP.fmt(d * 0.621371, 0) + ' miles · ' + KP.fmt(d * 0.539957, 0) + ' nautical miles', style: { fontSize: '1.3rem', fontWeight: 800 } }));
    dist.appendChild(h('small', { text: x[2] + ' → ' + y[2] + '. Great-circle distance; a non-stop flight takes roughly ' + Math.floor(hrs) + ' h ' + Math.round((hrs % 1) * 60) + ' min. Real routes are usually a little longer.' }));
  }
  [a1, a2].forEach(function (e) { e.addEventListener('input', calc); });
  function list() {
    var s = q.value.trim().toLowerCase(), c = country.value, z = size.value, exact = s.length === 3 && byCode[s.toUpperCase()];
    var r = data.filter(function (a) { if (c && a[4] !== c) return false; if (z && a[5] !== z) return false; return !s || a._s.indexOf(s) >= 0; });
    r.sort(function (a, b) { var x = sortK === 11 ? String(a._c).localeCompare(b._c) : sortK === 8 ? (a[8] || 0) - (b[8] || 0) : String(a[sortK]).localeCompare(String(b[sortK])); return x * dir; });
    if (exact) r.sort(function (a, b) { return (b[0] === exact[0]) - (a[0] === exact[0]); });
    return r;
  }
  function draw() {
    var r = list(), C = [[0, 'IATA'], [1, 'ICAO'], [2, 'Airport'], [3, 'City'], [11, 'Country'], [5, 'Size'], [8, 'Elevation'], [6, 'Map']];
    var t = h('table', { class: 'kp-table kp-dt' }, [h('tr', {}, C.map(function (c) { return h('th', { text: c[1] + (sortK === c[0] ? (dir > 0 ? ' ▲' : ' ▼') : ''), style: { cursor: c[0] === 6 ? 'default' : 'pointer', whiteSpace: 'nowrap' }, onclick: function () { if (c[0] === 6) return; if (sortK === c[0]) dir = -dir; else { sortK = c[0]; dir = 1; } draw(); } }); }))]);
    r.slice(0, 400).forEach(function (a) {
      t.appendChild(h('tr', {}, [h('td', {}, [h('b', { text: a[0], style: { cursor: 'copy' }, title: 'Copy', onclick: function () { KP.copy(a[0]); } })]), h('td', { text: a[1] }), h('td', { text: a[2] }), h('td', { text: a[3] }), h('td', { text: a._c }),
        h('td', { text: a[5] === 'L' ? 'Large' : 'Medium' }), h('td', { text: a[8] == null ? '' : KP.fmt(a[8], 0) + ' ft', style: { whiteSpace: 'nowrap' } }),
        h('td', {}, [h('a', { href: 'https://www.openstreetmap.org/?mlat=' + a[6] + '&mlon=' + a[7] + '#map=13/' + a[6] + '/' + a[7], target: '_blank', rel: 'noopener', text: '🗺️' })])]));
    });
    wrap.innerHTML = ''; wrap.appendChild(t); count.textContent = r.length + ' of ' + data.length + ' airports' + (r.length > 400 ? ' (showing the first 400 – search to narrow down)' : '') + '.';
  }
  function csv() { return 'iata,icao,name,city,country_code,country,size,latitude,longitude,elevation_ft,scheduled_service\n' + data.map(function (a) { return [a[0], a[1], a[2], a[3], a[4], a._c, a[5] === 'L' ? 'large' : 'medium', a[6], a[7], a[8] == null ? '' : a[8], a[9] ? 'yes' : 'no'].map(function (c) { return /[",]/.test(String(c)) ? '"' + String(c).replace(/"/g, '""') + '"' : c; }).join(','); }).join('\n'); }
  q.addEventListener('input', draw); country.addEventListener('change', draw); size.addEventListener('change', draw);
  root.appendChild(h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: '10px' } }, [q, country, size]));
  root.appendChild(count); root.appendChild(wrap);
  root.appendChild(KP.row([KP.btn('⬇ CSV', function () { KP.download('\ufeff' + csv(), 'airports-of-the-world.csv', 'text/csv'); }, 'ghost'), KP.btn('⬇ JSON', function () { KP.download(JSON.stringify(data.map(function (a) { return { iata: a[0], icao: a[1], name: a[2], city: a[3], country: a[4], size: a[5] === 'L' ? 'large' : 'medium', lat: a[6], lon: a[7], elevation_ft: a[8] }; })), 'airports-of-the-world.json', 'application/json'); }, 'ghost')]));
  root.appendChild(h('h3', { text: '✈️ Flight distance between two airports' }));
  root.appendChild(h('div', { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', maxWidth: '420px' } }, [a1, a2])); root.appendChild(dist);
  root.appendChild(h('small', { html: 'Source: <a href="https://ourairports.com/data/" rel="noopener">OurAirports</a> open data (public domain), large and medium airports with an IATA code, downloaded December 2026. Always check flight details with your airline.' }));
  wrap.appendChild(h('p', { class: 'kp-loading', text: 'Loading airports…' }));
  fetch(KP_ITEM.base + 'data.json').then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) {
    data = j.rows; var cs = {};
    data.forEach(function (a) { a._c = cn(a[4]); a._s = (a[0] + ' ' + a[1] + ' ' + a[2] + ' ' + a[3] + ' ' + a._c).toLowerCase(); byCode[a[0]] = a; cs[a[4]] = a._c; });
    Object.keys(cs).sort(function (x, y) { return cs[x].localeCompare(cs[y]); }).forEach(function (c) { country.appendChild(h('option', { value: c, text: cs[c] })); });
    sortK = 0; draw(); a1.value = 'DAC'; a2.value = 'LHR'; calc();
  }).catch(function () { wrap.innerHTML = ''; wrap.appendChild(h('p', { class: 'kp-err', text: 'The airport list could not load. Please refresh the page.' })); });
});
