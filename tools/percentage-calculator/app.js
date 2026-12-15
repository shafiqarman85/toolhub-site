KP.mount(function (root) {
  var h = KP.h;
  function block(title, a, mid, b, calc) {
    var x = KP.input({ type: 'number', step: 'any', placeholder: a }), y = KP.input({ type: 'number', step: 'any', placeholder: b });
    var r = h('b', { class: 'kp-big', style: { fontSize: '1.4rem' }, text: '—' });
    function run() { var v = calc(KP.num(x.value), KP.num(y.value)); r.textContent = isFinite(v) ? KP.fmt(v, 4) : '—'; }
    x.addEventListener('input', run); y.addEventListener('input', run);
    return KP.card([h('b', { text: title }), KP.row([x, h('span', { text: mid }), y, h('span', { text: '=' }), r], 'kp-pc')]);
  }
  root.appendChild(block('What is X% of Y?', '%', '% of', 'number', function (p, n) { return p / 100 * n; }));
  root.appendChild(block('X is what percent of Y?', 'number', 'is what % of', 'total', function (a, b) { return a / b * 100; }));
  root.appendChild(block('Percentage increase or decrease from X to Y', 'from', '→', 'to', function (a, b) { return (b - a) / Math.abs(a) * 100; }));
  root.appendChild(block('Add X% to a number (e.g. VAT)', 'number', '+', '%', function (n, p) { return n * (1 + p / 100); }));
  root.appendChild(block('Take X% off a price (discount)', 'price', '−', '%', function (n, p) { return n * (1 - p / 100); }));
  root.appendChild(block('A number is X% of what total?', 'number', 'is this % of the total:', '%', function (n, p) { return n / (p / 100); }));
});
