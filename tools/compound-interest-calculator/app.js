KP.mount(function (root) {
  var h = KP.h, P = KP.input({ type: 'number', step: 'any', value: 100000 }), add = KP.input({ type: 'number', step: 'any', value: 5000 }), r = KP.input({ type: 'number', step: 'any', value: 8 }), y = KP.input({ type: 'number', step: 'any', value: 10 });
  var n = KP.select([[1, 'Yearly'], [2, 'Half-yearly'], [4, 'Quarterly'], [12, 'Monthly'], [365, 'Daily']]); n.value = 12;
  var out = h('div'), canvas = h('canvas', { width: 700, height: 220, style: { width: '100%', height: 'auto' } });
  function run() {
    var p = KP.num(P.value) || 0, m = KP.num(add.value) || 0, rate = (KP.num(r.value) || 0) / 100, yrs = Math.min(100, KP.num(y.value) || 0), k = +n.value;
    var bal = p, dep = p, rows = [], months = Math.round(yrs * 12);
    for (var i = 1; i <= months; i++) {
      bal *= Math.pow(1 + rate / k, k / 12); bal += m; dep += m;
      if (i % 12 === 0 || i === months) rows.push([Math.ceil(i / 12), dep, bal]);
    }
    out.innerHTML = '';
    out.appendChild(h('div', { class: 'kp-big', text: KP.fmt(bal, 0) }));
    out.appendChild(h('p', { class: 'kp-note', text: 'You put in ' + KP.fmt(dep, 0) + ' and earn ' + KP.fmt(bal - dep, 0) + ' interest.' }));
    var t = h('table', { class: 'kp-table' }); t.appendChild(h('tr', {}, [h('th', { text: 'Year' }), h('th', { text: 'Paid in' }), h('th', { text: 'Interest' }), h('th', { text: 'Balance' })]));
    rows.forEach(function (x) { t.appendChild(h('tr', {}, [h('td', { text: x[0] }), h('td', { text: KP.fmt(x[1], 0) }), h('td', { text: KP.fmt(x[2] - x[1], 0) }), h('td', { text: KP.fmt(x[2], 0) })])); });
    out.appendChild(canvas); out.appendChild(t);
    var c = canvas.getContext('2d'), W = 700, H = 220, max = rows.length ? rows[rows.length - 1][2] : 1; c.clearRect(0, 0, W, H);
    var bw = W / Math.max(1, rows.length);
    rows.forEach(function (x, i) { var hb = x[2] / max * (H - 20), hd = x[1] / max * (H - 20); c.fillStyle = '#7fe3d4'; c.fillRect(i * bw + 2, H - hb, bw - 4, hb); c.fillStyle = '#1f9e93'; c.fillRect(i * bw + 2, H - hd, bw - 4, hd); });
  }
  [P, add, r, y, n].forEach(function (e) { e.addEventListener('input', run); e.addEventListener('change', run); });
  root.appendChild(KP.card([KP.row([KP.field('Starting amount', P), KP.field('Add every month', add), KP.field('Yearly interest %', r), KP.field('Years', y), KP.field('Compounding', n)]), out]));
  run();
});
