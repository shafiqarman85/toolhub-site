KP.mount(function (root) {
  var h = KP.h;
  var cur = KP.input({ value: KP.store.get('zk-cur', 'BDT'), placeholder: 'e.g. BDT, USD' });
  var nisabBy = KP.select([['silver', 'Silver (595 g) – lower, used by many scholars'], ['gold', 'Gold (85 g)']]);
  var gp = KP.input({ type: 'number', min: 0, step: 'any', placeholder: 'Price of 1 gram gold today' });
  var sp = KP.input({ type: 'number', min: 0, step: 'any', placeholder: 'Price of 1 gram silver today' });
  var fields = [
    ['cash', 'Cash in hand and in bank accounts'], ['gold', 'Value of gold you own'], ['silver', 'Value of silver you own'],
    ['invest', 'Shares, savings certificates, investments'], ['business', 'Business stock / goods for sale'], ['lent', 'Money others owe you (that you expect back)'], ['other', 'Other zakatable assets']
  ];
  var inputs = {};
  var assets = h('div');
  fields.forEach(function (f) { inputs[f[0]] = KP.input({ type: 'number', min: 0, step: 'any', placeholder: '0' }); assets.appendChild(KP.field(f[1], inputs[f[0]])); });
  var debts = KP.input({ type: 'number', min: 0, step: 'any', placeholder: '0' });
  var out = KP.out();
  function run() {
    KP.store.set('zk-cur', cur.value);
    out.innerHTML = '';
    var total = 0; for (var k in inputs) total += KP.num(inputs[k].value) || 0;
    var net = total - (KP.num(debts.value) || 0);
    var price = nisabBy.value === 'gold' ? KP.num(gp.value) * 85 : KP.num(sp.value) * 595;
    var c = (cur.value || '').toUpperCase();
    out.appendChild(h('p', { text: 'Net zakatable wealth: ' + KP.fmt(net) + ' ' + c }));
    if (!(price > 0)) { out.appendChild(h('p', { class: 'kp-err', text: 'Enter today\'s ' + nisabBy.value + ' price per gram to check the nisab.' })); return; }
    out.appendChild(h('p', { text: 'Nisab threshold (' + nisabBy.value + '): ' + KP.fmt(price) + ' ' + c }));
    if (net < price) { out.appendChild(h('div', { class: 'kp-big', text: 'No zakat due' })); out.appendChild(h('p', { text: 'Your net wealth is below the nisab.' })); return; }
    out.appendChild(h('p', { text: 'Zakat due (2.5%)' }));
    out.appendChild(h('div', { class: 'kp-big', text: KP.fmt(net * 0.025) + ' ' + c }));
    out.appendChild(h('small', { text: 'This applies if you have held this wealth for one lunar year (hawl). Rules differ between scholars on jewellery, debts and investments. Please confirm with a trusted scholar.' }));
  }
  root.appendChild(KP.row([KP.field('Currency', cur), KP.field('Nisab based on', nisabBy)]));
  root.appendChild(KP.row([KP.field('Gold price per gram', gp), KP.field('Silver price per gram', sp)]));
  root.appendChild(h('h3', { text: 'What you own' })); root.appendChild(assets);
  root.appendChild(KP.field('Debts and bills due now (subtract)', debts));
  root.appendChild(KP.btn('Calculate zakat', run)); root.appendChild(out);
  root.addEventListener('input', run);
});
