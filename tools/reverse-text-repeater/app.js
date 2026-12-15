KP.mount(function (root) {
  var h = KP.h, inp = h('textarea', { class: 'kp-in kp-ta', rows: 5, placeholder: 'Type or paste text' }), out = h('textarea', { class: 'kp-in kp-ta', rows: 6, readonly: true });
  var times = KP.input({ type: 'number', value: 5, min: 1, max: 10000 }), joiner = KP.select([['\n', 'New line'], [' ', 'Space'], ['', 'Nothing'], [', ', 'Comma']]);
  function chars(s) { return Array.from(s); }
  var acts = [
    ['Reverse text', function (s) { return chars(s).reverse().join(''); }],
    ['Reverse each word', function (s) { return s.split(/(\s+)/).map(function (w) { return chars(w).reverse().join(''); }).join(''); }],
    ['Reverse word order', function (s) { return s.split('\n').map(function (l) { return l.split(/\s+/).reverse().join(' '); }).join('\n'); }],
    ['Reverse line order', function (s) { return s.split('\n').reverse().join('\n'); }],
    ['Repeat', function (s) { var n = Math.min(10000, Math.max(1, +times.value || 1)); return Array(n).fill(s).join(joiner.value); }]
  ];
  var cp = KP.btn('Copy result', function () { KP.copy(out.value, cp); }, 'ghost');
  root.appendChild(KP.card([inp, KP.row(acts.map(function (a) { return KP.btn(a[0], function () { out.value = a[1](inp.value); }); })),
    KP.row([KP.field('Repeat how many times', times), KP.field('Join with', joiner)], 'kp-two'), out, cp]));
});
