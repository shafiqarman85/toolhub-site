KP.mount(function (root) {
  var h = KP.h, data = [];
  var CAT = { am: 'Alkali metal', ae: 'Alkaline earth metal', tm: 'Transition metal', pt: 'Post-transition metal', ml: 'Metalloid', nm: 'Reactive non-metal', ng: 'Noble gas', la: 'Lanthanide', ac: 'Actinide', un: 'Unknown properties' };
  var q = KP.input({ type: 'search', placeholder: 'Search name, symbol or number…', 'aria-label': 'Search elements' }), cat = KP.select([['', 'All groups']].concat(Object.keys(CAT).map(function (k) { return [k, CAT[k]]; })));
  var grid = h('div', { class: 'kp-pt', role: 'list' }), detail = h('div', { class: 'kp-pt-detail' }), legend = h('div', { class: 'kp-pt-legend' }), tbl = h('div', { style: { overflowX: 'auto', maxHeight: '60vh', overflowY: 'auto' } });
  Object.keys(CAT).forEach(function (k) { legend.appendChild(h('button', { type: 'button', class: 'kp-pt-lg c-' + k, text: CAT[k], onclick: function () { cat.value = cat.value === k ? '' : k; filt(); } })); });
  function pos(e) {
    var z = e[0], g = e[5], p = e[6];
    if (e[4] === 'la' || e[4] === 'ac') { var off = e[4] === 'la' ? z - 57 : z - 89; return [3 + off, p + 3]; }
    return [g, p];
  }
  function show(e) {
    detail.innerHTML = '';
    var mass = e[3], unstable = /^\[/.test(mass);
    detail.appendChild(h('div', { class: 'kp-pt-big c-' + e[4] }, [h('small', { text: String(e[0]) }), h('b', { text: e[1] }), h('span', { text: e[2] }), h('small', { text: mass })]));
    var t = h('table', { class: 'kp-table' });
    [['Atomic number', e[0]], ['Symbol', e[1]], ['Name', e[2]], ['Atomic weight', mass + (unstable ? ' (mass number of a long-lived isotope; no stable isotopes)' : '')], ['Group', e[5] || (e[4] === 'la' ? 'Lanthanides (period 6)' : 'Actinides (period 7)')], ['Period', e[6]], ['Category', CAT[e[4]]], ['State at room temperature', e[7]]].forEach(function (r) { t.appendChild(h('tr', {}, [h('th', { text: r[0] }), h('td', { text: String(r[1]) })])); });
    detail.appendChild(t);
  }
  function match(e) { var s = q.value.trim().toLowerCase(); if (cat.value && e[4] !== cat.value) return false; return !s || e[1].toLowerCase() === s || String(e[0]) === s || e[2].toLowerCase().indexOf(s) >= 0 || (s.length <= 2 && e[1].toLowerCase().indexOf(s) === 0); }
  function filt() {
    var first = null;
    [].forEach.call(grid.children, function (c) { var e = c._e; if (!e) return; var ok = match(e); c.classList.toggle('dim', !ok); if (ok && !first) first = e; });
    if (q.value.trim() && first) show(first);
    drawTable();
  }
  function drawTable() {
    var t = h('table', { class: 'kp-table' }); t.appendChild(h('tr', {}, ['No.', 'Symbol', 'Name', 'Atomic weight', 'Group', 'Period', 'Category', 'State'].map(function (x) { return h('th', { text: x }); })));
    data.filter(match).forEach(function (e) { t.appendChild(h('tr', { style: { cursor: 'pointer' }, onclick: function () { show(e); detail.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } }, [e[0], e[1], e[2], e[3], e[5] || '–', e[6], CAT[e[4]], e[7]].map(function (x) { return h('td', { text: String(x) }); }))); });
    tbl.innerHTML = ''; tbl.appendChild(t);
  }
  function build() {
    grid.innerHTML = '';
    data.forEach(function (e) {
      var p = pos(e), c = h('button', { type: 'button', role: 'listitem', class: 'kp-pt-el c-' + e[4], title: e[2], 'aria-label': e[0] + ' ' + e[2], style: { gridColumn: p[0], gridRow: p[1] }, onclick: function () { show(e); } },
        [h('small', { text: String(e[0]) }), h('b', { text: e[1] }), h('span', { text: e[2] })]);
      c._e = e; grid.appendChild(c);
    });
    grid.appendChild(h('div', { class: 'kp-pt-ph c-la', style: { gridColumn: 3, gridRow: 6 }, text: '57–71' }));
    grid.appendChild(h('div', { class: 'kp-pt-ph c-ac', style: { gridColumn: 3, gridRow: 7 }, text: '89–103' }));
    show(data[0]); drawTable();
  }
  function csv() {
    var lines = ['number,symbol,name,atomic_weight,group,period,category,state'].concat(data.filter(match).map(function (e) { return [e[0], e[1], e[2], e[3], e[5] || '', e[6], CAT[e[4]], e[7]].join(','); }));
    KP.download(lines.join('\n') + '\n', 'periodic-table.csv', 'text/csv');
  }
  q.addEventListener('input', filt); cat.addEventListener('change', filt);
  root.appendChild(KP.row([KP.field('Find an element', q), KP.field('Group', cat), KP.btn('⬇ CSV', csv, 'ghost'), KP.btn('⬇ JSON', function () { KP.download(JSON.stringify(data.filter(match).map(function (e) { return { number: e[0], symbol: e[1], name: e[2], atomic_weight: e[3], group: e[5] || null, period: e[6], category: CAT[e[4]], state: e[7] }; }), null, 1), 'periodic-table.json', 'application/json'); }, 'ghost')]));
  root.appendChild(legend);
  root.appendChild(h('div', { class: 'kp-pt-scroll' }, [grid])); root.appendChild(detail);
  root.appendChild(h('h3', { text: 'All elements as a list' })); root.appendChild(tbl);
  root.appendChild(h('p', { class: 'kp-note', html: 'Atomic weights are the abridged standard atomic weights published by <a href="https://iupac.qmul.ac.uk/AtWt/" rel="noopener">IUPAC (CIAAW)</a>, rounded to five significant figures. Numbers in [brackets] are the mass number of a long-lived isotope. Element facts are public scientific data; this table was compiled by KitPearl and may be reused freely.' }));
  fetch(KP_ITEM.base + 'data.json').then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (j) { data = j; build(); })
    .catch(function () { grid.textContent = 'Sorry, the element data could not be loaded. Please refresh the page.'; });
});
