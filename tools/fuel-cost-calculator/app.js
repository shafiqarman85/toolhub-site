KP.mount(function (root) {
  var h = KP.h, dist = KP.input({ type: 'number', step: 'any', value: 250 }), unit = KP.select([['km', 'km'], ['mi', 'miles']]);
  var eco = KP.input({ type: 'number', step: 'any', value: 12 }), ecoU = KP.select([['kml', 'km per litre'], ['l100', 'litres per 100 km'], ['mpg', 'miles per US gallon'], ['mpguk', 'miles per UK gallon']]);
  var price = KP.input({ type: 'number', step: 'any', value: 125 }), priceU = KP.select([['l', 'per litre'], ['gal', 'per US gallon'], ['galuk', 'per UK gallon']]);
  var trip = h('input', { type: 'checkbox' }), ppl = KP.input({ type: 'number', value: 1, min: 1 }), out = h('div');
  function run() {
    var d = KP.num(dist.value) || 0; if (unit.value === 'mi') d *= 1.609344; if (trip.checked) d *= 2;
    var e = KP.num(eco.value) || 0, kml = { kml: e, l100: 100 / e, mpg: e * 0.425143707, mpguk: e * 0.354006189 }[ecoU.value];
    var litres = d / kml, pl = (KP.num(price.value) || 0) / { l: 1, gal: 3.785411784, galuk: 4.54609 }[priceU.value], cost = litres * pl, n = Math.max(1, KP.num(ppl.value) || 1);
    out.innerHTML = '';
    out.appendChild(h('div', { class: 'kp-big', text: isFinite(cost) ? KP.fmt(cost, 2) : '—' }));
    out.appendChild(h('p', { class: 'kp-note', text: isFinite(litres) ? KP.fmt(d, 1) + ' km · ' + KP.fmt(litres, 2) + ' litres of fuel · ' + KP.fmt(cost / n, 2) + ' per person · ' + KP.fmt(cost / d, 2) + ' per km' : '' }));
  }
  [dist, unit, eco, ecoU, price, priceU, trip, ppl].forEach(function (x) { x.addEventListener('input', run); x.addEventListener('change', run); });
  root.appendChild(KP.card([KP.row([KP.field('Distance', dist), KP.field('Unit', unit)]), KP.row([KP.field('Fuel economy', eco), KP.field('Unit', ecoU)]), KP.row([KP.field('Fuel price', price), KP.field('Unit', priceU)]),
    KP.row([h('label', {}, [trip, ' Return trip (double the distance)']), KP.field('Split between people', ppl)]), out]));
  run();
});
