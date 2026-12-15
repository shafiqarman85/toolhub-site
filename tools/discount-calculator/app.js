KP.mount(function (root) {
  var h = KP.h, price = KP.input({ type: 'number', step: 'any', value: 1500 }), d1 = KP.input({ type: 'number', step: 'any', value: 20 }), d2 = KP.input({ type: 'number', step: 'any', value: 0, placeholder: 'optional' }), vat = KP.input({ type: 'number', step: 'any', value: 0 });
  var out = h('div'), sale = KP.input({ type: 'number', step: 'any', placeholder: 'Sale price' }), orig = KP.input({ type: 'number', step: 'any', placeholder: 'Original price' }), back = h('div', { class: 'kp-note' });
  function run() {
    var p = KP.num(price.value) || 0, a = KP.num(d1.value) || 0, b = KP.num(d2.value) || 0, v = KP.num(vat.value) || 0;
    var after1 = p * (1 - a / 100), after2 = after1 * (1 - b / 100), final = after2 * (1 + v / 100), save = p - after2;
    out.innerHTML = ''; out.appendChild(h('div', { class: 'kp-big', text: 'You pay ' + KP.fmt(final, 2) }));
    var t = h('table', { class: 'kp-table' });
    [['Original price', p], ['After first discount (' + a + '%)', after1], b ? ['After extra discount (' + b + '%)', after2] : null, ['You save', save], ['Total discount', p ? (save / p * 100).toFixed(2) + '%' : '0%'], v ? ['Price with ' + v + '% tax', final] : null].forEach(function (r) { if (r) t.appendChild(h('tr', {}, [h('td', { text: r[0] }), h('td', { text: typeof r[1] === 'number' ? KP.fmt(r[1], 2) : r[1] })])); });
    out.appendChild(t);
    var s = KP.num(sale.value), o = KP.num(orig.value);
    back.textContent = (isFinite(s) && isFinite(o) && o > 0) ? 'That is ' + ((1 - s / o) * 100).toFixed(2) + '% off (you save ' + KP.fmt(o - s, 2) + ').' : '';
  }
  [price, d1, d2, vat, sale, orig].forEach(function (e) { e.addEventListener('input', run); });
  root.appendChild(KP.card([KP.row([KP.field('Original price', price), KP.field('Discount %', d1), KP.field('Extra discount %', d2), KP.field('Tax / VAT %', vat)]), out]));
  root.appendChild(KP.card([h('b', { text: 'What % off is it?' }), KP.row([orig, sale]), back]));
  run();
});
