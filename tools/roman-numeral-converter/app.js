KP.mount(function (root) {
  var h = KP.h, num = KP.input({ type: 'number', min: 1, max: 3999, value: 2027 }), rom = KP.input({ value: '', placeholder: 'e.g. MMXXVII' }), o1 = h('div', { class: 'kp-big' }), o2 = h('div', { class: 'kp-big' }), steps = h('p', { class: 'kp-note' });
  var V = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
  function toR(n) { var r = '', parts = []; V.forEach(function (v) { while (n >= v[0]) { r += v[1]; n -= v[0]; parts.push(v[1] + '=' + v[0]); } }); steps.textContent = parts.join(' + '); return r; }
  function fromR(s) {
    s = s.toUpperCase().trim(); if (!/^[MDCLXVI]+$/.test(s)) return NaN;
    var map = { M: 1000, D: 500, C: 100, L: 50, X: 10, V: 5, I: 1 }, t = 0;
    for (var i = 0; i < s.length; i++) { var a = map[s[i]], b = map[s[i + 1]] || 0; t += a < b ? -a : a; }
    return toR(t) === s ? t : NaN;
  }
  function a() { var n = Math.floor(KP.num(num.value)); o1.textContent = n >= 1 && n <= 3999 ? toR(n) : 'Enter 1 to 3999'; }
  function b() { var v = fromR(rom.value); o2.textContent = rom.value ? (isFinite(v) ? v : 'Not a valid Roman numeral') : '—'; }
  num.addEventListener('input', a); rom.addEventListener('input', b);
  root.appendChild(KP.card([KP.field('Number → Roman numeral', num), o1, steps]));
  root.appendChild(KP.card([KP.field('Roman numeral → number', rom), o2]));
  a(); b();
});
