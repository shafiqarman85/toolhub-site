KP.mount(function (root) {
  var h = KP.h, inp = h('textarea', { class: 'kp-in kp-ta', rows: 4, placeholder: 'Type a title, one per line' });
  var sep = KP.select([['-', 'Hyphen (-)'], ['_', 'Underscore (_)']]), low = h('input', { type: 'checkbox', checked: true }), stop = h('input', { type: 'checkbox' });
  var max = KP.input({ type: 'number', value: 60, min: 10, max: 200 }), out = h('textarea', { class: 'kp-in kp-ta', rows: 4, readonly: true });
  var SW = ' a an and the of in on at to for with by from is are or ';
  function slug(t) {
    var s = t.normalize('NFKD').replace(/[\u0300-\u036f]/g, '');
    if (low.checked) s = s.toLowerCase();
    var words = s.replace(/[^\p{L}\p{N}]+/gu, ' ').trim().split(/\s+/).filter(Boolean);
    if (stop.checked) { var k = words.filter(function (w) { return SW.indexOf(' ' + w.toLowerCase() + ' ') < 0; }); if (k.length) words = k; }
    var r = words.join(sep.value), m = +max.value || 60;
    if (r.length > m) { r = r.slice(0, m); var i = r.lastIndexOf(sep.value); if (i > m * 0.6) r = r.slice(0, i); }
    return r;
  }
  function run() { out.value = inp.value.split('\n').map(slug).join('\n'); }
  [inp, sep, low, stop, max].forEach(function (e) { e.addEventListener('input', run); e.addEventListener('change', run); });
  var cp = KP.btn('Copy', function () { KP.copy(out.value, cp); });
  root.appendChild(KP.card([inp, KP.row([KP.field('Separator', sep), KP.field('Max length', max)], 'kp-two'),
    KP.row([h('label', {}, [low, ' Lower case']), h('label', {}, [stop, ' Remove small words (a, the, of…)'])]), KP.field('URL slug', out), cp]));
  inp.value = 'How to Apply for a Schengen Visa in 2027: Step-by-Step Guide'; run();
});
