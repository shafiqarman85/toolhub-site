KP.mount(function (root) {
  var h = KP.h;
  // Square feet per unit. Bangladesh standard values (they can differ by region).
  var U = [
    ['sqft', 'Square feet (বর্গফুট)', 1], ['sqm', 'Square metre (বর্গমিটার)', 10.7639104], ['sqyd', 'Square yard (বর্গগজ)', 9],
    ['decimal', 'Decimal / Shotangsho (শতাংশ)', 435.6], ['ojutangsho', 'Ojutangsho (অযুতাংশ)', 4.356], ['katha', 'Katha (কাঠা)', 720],
    ['bigha', 'Bigha (বিঘা) = 20 katha', 14400], ['chotak', 'Chotak (ছটাক)', 45], ['kani', 'Kani (কানি, 40 shotangsho)', 17424],
    ['acre', 'Acre (একর)', 43560], ['hectare', 'Hectare (হেক্টর)', 107639.104], ['sqkm', 'Square kilometre', 10763910.4]
  ];
  var val = KP.input({ type: 'number', min: 0, step: 'any', value: 1 });
  var from = KP.select(U.map(function (u) { return [u[0], u[1]]; })); from.value = 'katha';
  var tbody = h('tbody');
  function run() {
    var v = KP.num(val.value), f = U.filter(function (u) { return u[0] === from.value; })[0];
    tbody.innerHTML = '';
    if (!(v >= 0)) return;
    var sqft = v * f[2];
    U.forEach(function (u) { if (u[0] === f[0]) return; tbody.appendChild(h('tr', {}, [h('td', { text: u[1] }), h('td', {}, [h('b', { text: KP.fmt(sqft / u[2], 4) })])])); });
  }
  val.addEventListener('input', run); from.addEventListener('change', run);
  root.appendChild(KP.row([KP.field('Amount', val), KP.field('Unit', from)]));
  root.appendChild(h('table', { class: 'kp-table' }, [h('thead', {}, [h('tr', {}, [h('th', { text: 'Equals' }), h('th', { text: 'Value' })])]), tbody]));
  root.appendChild(h('small', { text: 'Standard values: 1 katha = 720 sq ft, 1 bigha = 20 katha, 1 decimal = 435.6 sq ft, 1 acre = 100 decimal. Kani and bigha sizes vary by district; check your local land office (ভূমি অফিস) for legal papers.' }));
  run();
});
