KP.mount(function (root) {
  var h = KP.h, wake = KP.input({ type: 'time', value: '07:00' }), bed = KP.input({ type: 'time', value: '23:00' }), fall = KP.input({ type: 'number', value: 15, min: 0, max: 60 });
  var o1 = h('div', { class: 'kp-chips' }), o2 = h('div', { class: 'kp-chips' });
  function t2m(t) { var p = t.split(':'); return (+p[0]) * 60 + (+p[1]); }
  function m2t(m) { m = ((m % 1440) + 1440) % 1440; var hh = Math.floor(m / 60), mm = m % 60; return new Date(2000, 0, 1, hh, mm).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }); }
  function chip(t, c) { return h('div', { class: 'kp-chip' + (c >= 5 ? ' best' : '') }, [h('b', { text: t }), h('small', { text: c + ' cycles · ' + (c * 1.5) + ' h' })]); }
  function run() {
    var f = +fall.value || 0, w = t2m(wake.value), b = t2m(bed.value);
    o1.innerHTML = ''; [6, 5, 4, 3].forEach(function (c) { o1.appendChild(chip(m2t(w - c * 90 - f), c)); });
    o2.innerHTML = ''; [3, 4, 5, 6].forEach(function (c) { o2.appendChild(chip(m2t(b + f + c * 90), c)); });
  }
  [wake, bed, fall].forEach(function (e) { e.addEventListener('input', run); });
  root.appendChild(KP.card([h('b', { text: 'I want to wake up at…' }), wake, h('p', { class: 'kp-note', text: 'Go to bed at one of these times:' }), o1]));
  root.appendChild(KP.card([h('b', { text: 'I am going to bed at…' }), bed, h('p', { class: 'kp-note', text: 'Set your alarm for one of these times:' }), o2, KP.field('Minutes it takes you to fall asleep', fall)]));
  run();
});
