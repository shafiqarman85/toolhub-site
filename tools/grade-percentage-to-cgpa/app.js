KP.mount(function (root) {
  var h = KP.h;
  var SCALES = {
    ugc: { name: 'Bangladesh universities – UGC 4.00 scale', max: 4, bands: [[80, 'A+', 4], [75, 'A', 3.75], [70, 'A-', 3.5], [65, 'B+', 3.25], [60, 'B', 3], [55, 'B-', 2.75], [50, 'C+', 2.5], [45, 'C', 2.25], [40, 'D', 2], [0, 'F', 0]] },
    board: { name: 'Bangladesh SSC / HSC – 5.00 scale', max: 5, bands: [[80, 'A+', 5], [70, 'A', 4], [60, 'A-', 3.5], [50, 'B', 3], [40, 'C', 2], [33, 'D', 1], [0, 'F', 0]] },
    cbse: { name: 'India CBSE – 10-point (× 9.5)', max: 10, factor: 9.5 },
    lin: { name: 'Simple proportion (any scale)', max: 4, linear: true }
  };
  var sc = KP.select(Object.keys(SCALES).map(function (k) { return [k, SCALES[k].name]; })), maxIn = KP.input({ type: 'number', value: 4, min: 1, step: 'any' });
  var pct = KP.input({ type: 'number', min: 0, max: 100, step: 'any', value: 78, placeholder: 'e.g. 78' }), gpa = KP.input({ type: 'number', min: 0, step: 'any', placeholder: 'e.g. 3.60' });
  var out1 = h('div', { class: 'kp-stats' }), out2 = h('div', { class: 'kp-stats' }), bandT = h('div'), maxF = KP.field('Scale maximum (e.g. 4, 5 or 10)', maxIn);
  function band(s, p) { for (var i = 0; i < s.bands.length; i++) if (p >= s.bands[i][0]) return [s.bands[i], i]; return [s.bands[s.bands.length - 1], s.bands.length - 1]; }
  function stat(box, items) { box.innerHTML = ''; items.forEach(function (x) { box.appendChild(h('div', { class: 'kp-stat' }, [h('b', { text: x[0] }), h('span', { text: x[1] })])); }); }
  function p2g() {
    var s = SCALES[sc.value], p = KP.num(pct.value); if (!isFinite(p) || p < 0 || p > 100) { stat(out1, [['—', 'Enter a percentage from 0 to 100']]); return; }
    if (s.bands) { var b = band(s, p)[0]; stat(out1, [[b[2].toFixed(2), 'Grade point (out of ' + s.max.toFixed(2) + ')'], [b[1], 'Letter grade']]); }
    else if (s.factor) stat(out1, [[KP.fmt(p / s.factor, 2), 'CGPA (out of 10)'], ['÷ 9.5', 'CBSE rule']]);
    else { var m = KP.num(maxIn.value) || 4; stat(out1, [[KP.fmt(p / 100 * m, 2), 'GPA (out of ' + m + ')'], ['simple', 'proportion']]); }
  }
  function g2p() {
    var s = SCALES[sc.value], g = KP.num(gpa.value); if (!isFinite(g)) { stat(out2, [['—', 'Enter your CGPA or GPA']]); return; }
    if (s.bands) {
      if (g > s.max || g < 0) { stat(out2, [['—', 'CGPA must be between 0 and ' + s.max]]); return; }
      // find the band that contains this GP and interpolate inside the band for an approximate percentage
      var B = s.bands, res = null;
      for (var i = 0; i < B.length - 1; i++) {
        var hiGP = B[i][2], loGP = B[i + 1][2], hiP = B[i][0], loP = B[i + 1][0];
        if (g >= hiGP) { res = hiP; break; }
        if (g >= loGP) { res = loP + (g - loGP) / (hiGP - loGP) * (hiP - loP); break; }
      }
      if (res == null) res = 0;
      stat(out2, [['≈ ' + KP.fmt(res, 1) + '%', 'Approximate percentage'], [band(s, res)[0][1], 'Grade band']]);
    } else if (s.factor) stat(out2, [[KP.fmt(g * s.factor, 1) + '%', 'Percentage (CGPA × 9.5)'], ['CBSE', 'rule']]);
    else { var m = KP.num(maxIn.value) || 4; stat(out2, [[KP.fmt(g / m * 100, 1) + '%', 'Percentage (simple proportion)'], ['', '']]); }
  }
  function table() {
    var s = SCALES[sc.value]; bandT.innerHTML = ''; maxF.style.display = s.linear ? '' : 'none';
    if (!s.bands) return;
    var t = h('table', { class: 'kp-table' }); t.appendChild(h('tr', {}, [h('th', { text: 'Marks (%)' }), h('th', { text: 'Letter grade' }), h('th', { text: 'Grade point' })]));
    s.bands.forEach(function (b, i) { var top = i ? s.bands[i - 1][0] - 1 : 100; t.appendChild(h('tr', {}, [h('td', { text: b[0] + '–' + top }), h('td', { text: b[1] }), h('td', { text: b[2].toFixed(2) })])); });
    bandT.appendChild(h('h3', { text: 'Grading table: ' + s.name })); bandT.appendChild(t);
  }
  // Subject list → CGPA (weighted by credits)
  var subs = KP.store.get('pct-cgpa', [{ n: 'Subject 1', m: 82, c: 3 }, { n: 'Subject 2', m: 71, c: 3 }, { n: 'Subject 3', m: 64, c: 2 }]), list = h('div'), out3 = h('div', { class: 'kp-stats' });
  function calc() {
    var s = SCALES[sc.value], tp = 0, tc = 0;
    subs.forEach(function (x) { var m = +x.m, c = +x.c || 0; if (!isFinite(m) || !c) return; var gp = s.bands ? band(s, m)[0][2] : s.factor ? m / s.factor : m / 100 * (KP.num(maxIn.value) || 4); tp += gp * c; tc += c; });
    KP.store.set('pct-cgpa', subs);
    stat(out3, [[tc ? (tp / tc).toFixed(2) : '—', 'CGPA'], [KP.fmt(tc, 1), 'Total credits']]);
  }
  function drawSubs() {
    list.innerHTML = '';
    subs.forEach(function (x, i) {
      var n = KP.input({ value: x.n, 'aria-label': 'Subject name' }), m = KP.input({ type: 'number', value: x.m, min: 0, max: 100, step: 'any', 'aria-label': 'Marks %' }), c = KP.input({ type: 'number', value: x.c, min: 0, step: 'any', 'aria-label': 'Credits' });
      n.oninput = function () { x.n = n.value; calc(); }; m.oninput = function () { x.m = m.value; calc(); }; c.oninput = function () { x.c = c.value; calc(); };
      list.appendChild(h('div', { class: 'kp-row', style: { marginBottom: '6px' } }, [h('div', { style: { flex: 3 } }, [n]), h('div', { style: { flex: 1 } }, [m]), h('div', { style: { flex: 1 } }, [c]), KP.btn('✕', function () { subs.splice(i, 1); drawSubs(); }, 'ghost')]));
    });
    calc();
  }
  function all() { table(); p2g(); g2p(); calc(); }
  sc.addEventListener('change', all); maxIn.addEventListener('input', all); pct.addEventListener('input', p2g); gpa.addEventListener('input', g2p);
  root.appendChild(KP.row([KP.field('Grading system', sc), maxF]));
  root.appendChild(h('h3', { text: 'Percentage → CGPA' })); root.appendChild(KP.row([KP.field('Your marks (%)', pct)])); root.appendChild(out1);
  root.appendChild(h('h3', { text: 'CGPA → Percentage' })); root.appendChild(KP.row([KP.field('Your CGPA / GPA', gpa)])); root.appendChild(out2);
  root.appendChild(h('h3', { text: 'Marks of several subjects → CGPA' }));
  root.appendChild(h('small', { text: 'Subject · Marks (%) · Credits' })); root.appendChild(list);
  root.appendChild(KP.row([KP.btn('+ Add subject', function () { subs.push({ n: 'Subject ' + (subs.length + 1), m: '', c: 3 }); drawSubs(); }, 'ghost')])); root.appendChild(out3);
  root.appendChild(bandT);
  root.appendChild(h('p', { class: 'kp-note', text: 'Estimate only – universities, boards and employers can use their own rules. Check the official conversion of your institution before you use a figure in an application.' }));
  drawSubs(); all();
});
