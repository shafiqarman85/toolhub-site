KP.mount(function (root) {
  var h = KP.h;
  // [US, UK, EU, foot length cm] – common adult charts; brands differ slightly.
  var T = {
    men: [[6, 5, 39, 24], [6.5, 5.5, 39.5, 24.5], [7, 6, 40, 25], [7.5, 6.5, 40.5, 25.5], [8, 7, 41, 26], [8.5, 7.5, 42, 26.5], [9, 8, 42.5, 27], [9.5, 8.5, 43, 27.5], [10, 9, 44, 28], [10.5, 9.5, 44.5, 28.5], [11, 10, 45, 29], [11.5, 10.5, 45.5, 29.5], [12, 11, 46, 30], [13, 12, 47.5, 31], [14, 13, 48.5, 32]],
    women: [[5, 3, 35.5, 22], [5.5, 3.5, 36, 22.5], [6, 4, 36.5, 23], [6.5, 4.5, 37.5, 23.5], [7, 5, 38, 24], [7.5, 5.5, 38.5, 24.5], [8, 6, 39, 25], [8.5, 6.5, 40, 25.5], [9, 7, 40.5, 26], [9.5, 7.5, 41, 26.5], [10, 8, 42, 27], [10.5, 8.5, 42.5, 27.5], [11, 9, 43, 28], [12, 10, 44, 29]],
    kids: [[10.5, 10, 27.5, 16.5], [11, 10.5, 28, 17], [11.5, 11, 29, 17.5], [12, 11.5, 30, 18], [12.5, 12, 30.5, 18.5], [13, 12.5, 31, 19], [13.5, 13, 31.5, 19.5], [1, 13.5, 32, 20], [1.5, 1, 33, 20.5], [2, 1.5, 33.5, 21], [2.5, 2, 34, 21.5], [3, 2.5, 35, 22]]
  };
  var NAMES = ['US', 'UK', 'EU', 'Foot length (cm)'];
  var who = KP.select([['men', 'Men'], ['women', 'Women'], ['kids', 'Kids (older children)']]), from = KP.select([[0, 'US'], [1, 'UK'], [2, 'EU'], [3, 'Foot length (cm)']]);
  var val = KP.select([]), out = h('div', { class: 'kp-stats' }), tbl = h('div', { style: { overflowX: 'auto' } });
  var foot = KP.input({ type: 'number', step: '0.1', min: 10, max: 35, placeholder: 'e.g. 26.5' }), fu = KP.select([['cm', 'cm'], ['in', 'inches']]), fout = h('p');
  function fill() {
    var rows = T[who.value], c = +from.value, keep = val.value; val.innerHTML = '';
    rows.forEach(function (r, i) { val.appendChild(h('option', { value: i, text: (c === 2 || c === 3 ? '' : NAMES[c] + ' ') + r[c] + (c === 3 ? ' cm' : '') })); });
    val.value = keep && keep < rows.length ? keep : Math.floor(rows.length / 2);
  }
  function show() {
    var r = T[who.value][+val.value]; if (!r) return; out.innerHTML = '';
    NAMES.forEach(function (n, i) { out.appendChild(h('div', { class: 'kp-stat' }, [h('b', { text: String(r[i]) }), h('span', { text: n })])); });
    var t = h('table', { class: 'kp-table' }); t.appendChild(h('tr', {}, NAMES.map(function (n) { return h('th', { text: n }); })));
    T[who.value].forEach(function (x, i) { t.appendChild(h('tr', { style: i === +val.value ? { background: 'var(--kp-pearl)', fontWeight: 700 } : null }, x.map(function (y) { return h('td', { text: String(y) }); }))); });
    tbl.innerHTML = ''; tbl.appendChild(t);
  }
  function byFoot() {
    var v = KP.num(foot.value); if (!isFinite(v) || v <= 0) { fout.textContent = ''; return; }
    var cm = fu.value === 'in' ? v * 2.54 : v, rows = T[who.value], best = rows[0], bi = 0;
    rows.forEach(function (r, i) { if (r[3] <= cm + 0.25) { best = r; bi = i; } });
    if (cm > rows[rows.length - 1][3] + 1 || cm < rows[0][3] - 1) { fout.textContent = 'That length is outside this chart. Try another group (men, women or kids).'; return; }
    val.value = bi; from.value = from.value; show();
    fout.innerHTML = ''; fout.appendChild(h('b', { text: 'Foot ' + KP.fmt(cm, 1) + ' cm → about US ' + best[0] + ', UK ' + best[1] + ', EU ' + best[2] + '. ' }));
    fout.appendChild(document.createTextNode('If you are between sizes, choose the larger one.'));
  }
  who.addEventListener('change', function () { fill(); show(); byFoot(); });
  from.addEventListener('change', function () { fill(); show(); });
  val.addEventListener('change', show);
  foot.addEventListener('input', byFoot); fu.addEventListener('change', byFoot);
  root.appendChild(KP.row([KP.field('Size chart', who), KP.field('I know my size in', from), KP.field('Size', val)]));
  root.appendChild(out);
  root.appendChild(h('h3', { text: 'Find your size from foot length' }));
  root.appendChild(KP.row([KP.field('Foot length (heel to longest toe)', foot), KP.field('Unit', fu)]));
  root.appendChild(fout);
  root.appendChild(h('h3', { text: 'Full chart' })); root.appendChild(tbl);
  root.appendChild(h('p', { class: 'kp-note', text: 'Sizes are a general guide. Brands and countries differ by up to half a size, so check the brand’s own chart when you can.' }));
  fill(); show();
});
