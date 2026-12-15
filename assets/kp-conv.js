/* KitPearl generic unit converter. Needs assets/kp-units.js. KP.conv(root, {group, from, to, value}) */
(function () {
  function toBase(u, v) { return u[4] ? u[4] / v : v * u[2] + u[3]; }
  function fromBase(u, b) { return u[4] ? u[4] / b : (b - u[3]) / u[2]; }
  function fmt(x) {
    if (!isFinite(x)) return '—';
    if (x === 0) return '0';
    var a = Math.abs(x);
    if (a >= 1e9 || a < 1e-6) return x.toExponential(4).replace(/\.?0+e/, 'e');
    return Number(x.toPrecision(10)).toLocaleString(undefined, { maximumFractionDigits: a < 1 ? 8 : 6 });
  }
  KP.convValue = function (group, a, b, v) {
    var g = window.KP_UNITS[group], ua = g.units.filter(function (u) { return u[0] === a; })[0], ub = g.units.filter(function (u) { return u[0] === b; })[0];
    return fromBase(ub, toBase(ua, v));
  };
  KP.convFmt = fmt;
  KP.conv = function (root, o) {
    var h = KP.h, g = window.KP_UNITS[o.group], units = g.units;
    var saved = KP.store.get('conv:' + o.group + ':' + (o.key || ''), null) || {};
    var opts = units.map(function (u) { return [u[0], u[1]]; });
    var amt = KP.input({ type: 'number', step: 'any', value: saved.v != null ? saved.v : (o.value != null ? o.value : 1), 'aria-label': 'Value' });
    var from = KP.select(opts, { 'aria-label': 'From unit' }), to = KP.select(opts, { 'aria-label': 'To unit' });
    from.value = saved.a || o.from || units[0][0]; to.value = saved.b || o.to || units[1][0];
    var swap = KP.btn('⇄', function () { var t = from.value; from.value = to.value; to.value = t; run(); }, 'kp-swap');
    swap.setAttribute('aria-label', 'Swap units');
    var big = h('div', { class: 'kp-big', 'aria-live': 'polite' }), formula = h('p', { class: 'kp-note' });
    var copyB = KP.btn('Copy result', function () { KP.copy(big.getAttribute('data-v') || '', copyB); }, 'ghost');
    var tbl = h('table', { class: 'kp-table' });
    function unitOf(k) { return units.filter(function (u) { return u[0] === k; })[0]; }
    function run() {
      var v = KP.num(amt.value), a = unitOf(from.value), b = unitOf(to.value);
      KP.store.set('conv:' + o.group + ':' + (o.key || ''), { v: amt.value, a: from.value, b: to.value });
      var r = isFinite(v) ? fromBase(b, toBase(a, v)) : NaN;
      big.textContent = isFinite(r) ? fmt(v) + ' ' + a[0] + ' = ' + fmt(r) + ' ' + b[0] : 'Enter a number';
      big.setAttribute('data-v', isFinite(r) ? fmt(r) : '');
      if (!a[4] && !b[4] && !a[3] && !b[3] && isFinite(v)) formula.textContent = 'Formula: multiply by ' + fmt(a[2] / b[2]) + '  (1 ' + a[0] + ' = ' + fmt(a[2] / b[2]) + ' ' + b[0] + ')';
      else formula.textContent = '';
      tbl.innerHTML = '';
      tbl.appendChild(h('tr', {}, [h('th', { text: (isFinite(v) ? fmt(v) : '') + ' ' + a[1] + ' in every unit' }), h('th', { text: 'Value' })]));
      units.forEach(function (u) {
        if (u[0] === a[0] || !isFinite(v)) return;
        var val = fmt(fromBase(u, toBase(a, v)));
        var tr = h('tr', { title: 'Click to copy', style: { cursor: 'pointer' } }, [h('td', { text: u[1] }), h('td', { text: val })]);
        tr.addEventListener('click', function () { KP.copy(val); tr.style.background = 'rgba(31,158,147,.12)'; setTimeout(function () { tr.style.background = ''; }, 600); });
        tbl.appendChild(tr);
      });
    }
    [amt, from, to].forEach(function (e) { e.addEventListener('input', run); e.addEventListener('change', run); });
    root.appendChild(KP.card([KP.row([KP.field('Value', amt), KP.field('From', from), swap, KP.field('To', to)], 'kp-conv-row'), big, formula, copyB]));
    root.appendChild(KP.card([tbl]));
    run();
  };
})();
