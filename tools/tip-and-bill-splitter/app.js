KP.mount(function (root) {
  var h = KP.h, bill = KP.input({ type: 'number', step: 'any', value: 2400 }), tip = KP.input({ type: 'number', step: 'any', value: 10 }), tax = KP.input({ type: 'number', step: 'any', value: 0 });
  var ppl = KP.input({ type: 'number', min: 1, value: 4 }), round = h('input', { type: 'checkbox' }), out = h('div');
  var quick = KP.row([0, 5, 10, 15, 20].map(function (p) { return KP.btn(p + '%', function () { tip.value = p; run(); }, 'ghost'); }));
  function run() {
    var b = KP.num(bill.value) || 0, t = KP.num(tip.value) || 0, x = KP.num(tax.value) || 0, n = Math.max(1, Math.round(KP.num(ppl.value) || 1));
    var taxA = b * x / 100, tipA = b * t / 100, total = b + taxA + tipA, each = total / n;
    if (round.checked) { each = Math.ceil(each); }
    out.innerHTML = '';
    out.appendChild(h('div', { class: 'kp-big', text: KP.fmt(each, 2) + ' each' }));
    var tb = h('table', { class: 'kp-table' });
    [['Bill', b], ['Tax / VAT / service', taxA], ['Tip', tipA], ['Total to pay', total], ['People', n], ['Each person pays', each], ['Tip per person', tipA / n]].forEach(function (r) { tb.appendChild(h('tr', {}, [h('td', { text: r[0] }), h('td', { text: r[0] === 'People' ? r[1] : KP.fmt(r[1], 2) })])); });
    if (round.checked) tb.appendChild(h('tr', {}, [h('td', { text: 'Extra collected by rounding up' }), h('td', { text: KP.fmt(each * n - total, 2) })]));
    out.appendChild(tb);
  }
  [bill, tip, tax, ppl, round].forEach(function (e) { e.addEventListener('input', run); e.addEventListener('change', run); });
  root.appendChild(KP.card([KP.row([KP.field('Bill amount', bill), KP.field('Tip %', tip), KP.field('Tax or service %', tax), KP.field('Number of people', ppl)]), quick, h('label', {}, [round, ' Round each share up to a whole number']), out]));
  run();
});
