KP.mount(function (root) {
  var h = KP.h;
  var len = KP.input({ type: 'range', min: 6, max: 64, value: 16 }), lv = h('b', { text: '16' });
  var sets = { upper: 'ABCDEFGHJKLMNPQRSTUVWXYZ', lower: 'abcdefghijkmnopqrstuvwxyz', digits: '23456789', symbols: '!@#$%^&*()-_=+[]{};:,.?' };
  var amb = 'IlO0o1';
  var cb = {}; ['upper', 'lower', 'digits', 'symbols'].forEach(function (k) { cb[k] = h('input', { type: 'checkbox', checked: true }); });
  var noAmb = h('input', { type: 'checkbox', checked: true });
  var mode = KP.select([['chars', 'Random characters'], ['words', 'Easy-to-remember passphrase']]);
  var out = h('input', { class: 'kp-in', readonly: true, style: { fontFamily: 'ui-monospace,Consolas,monospace', fontSize: '1.3rem' } });
  var meter = h('p');
  var WORDS = 'apple river cloud tiger mango pearl rocket garden silver bridge candle forest planet violin coffee window dragon summer winter orange pencil castle ocean butter island marble rabbit falcon thunder meadow lantern velvet harbor cactus pepper comet saddle maple turtle jungle anchor crystal voyage biscuit kettle nectar quartz walnut zebra'.split(' ');
  function rnd(n) { var a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] % n; }
  function gen() {
    var L = +len.value, pw = '';
    if (mode.value === 'words') {
      var n = Math.max(3, Math.round(L / 5)), w = [];
      for (var i = 0; i < n; i++) { var x = WORDS[rnd(WORDS.length)]; w.push(cb.upper.checked ? x[0].toUpperCase() + x.slice(1) : x); }
      pw = w.join('-') + (cb.digits.checked ? '-' + (10 + rnd(90)) : '');
      meter.textContent = 'Strength: about ' + Math.round(n * Math.log2(WORDS.length) + (cb.digits.checked ? 6.5 : 0)) + ' bits';
    } else {
      var pool = '', req = [];
      for (var k in sets) if (cb[k].checked) { var s = sets[k]; if (!noAmb.checked) s += k === 'upper' ? 'IO' : k === 'lower' ? 'lo' : k === 'digits' ? '01' : ''; pool += s; req.push(s); }
      if (!pool) { out.value = ''; meter.textContent = 'Pick at least one character type.'; return; }
      var arr = req.map(function (s) { return s[rnd(s.length)]; });
      while (arr.length < L) arr.push(pool[rnd(pool.length)]);
      for (var j = arr.length - 1; j > 0; j--) { var r = rnd(j + 1), t = arr[j]; arr[j] = arr[r]; arr[r] = t; }
      pw = arr.slice(0, L).join('');
      var bits = Math.round(L * Math.log2(pool.length));
      meter.textContent = 'Strength: ' + (bits >= 100 ? 'Very strong' : bits >= 70 ? 'Strong' : bits >= 50 ? 'Fair' : 'Weak') + ' (about ' + bits + ' bits)';
    }
    out.value = pw;
  }
  len.addEventListener('input', function () { lv.textContent = len.value; gen(); });
  root.addEventListener('change', gen);
  var copyB = KP.btn('Copy', function () { KP.copy(out.value, copyB); });
  root.appendChild(KP.row([out, copyB, KP.btn('New', gen, 'ghost')]));
  root.appendChild(meter);
  root.appendChild(KP.row([KP.field('Length', len), lv, KP.field('Type', mode)]));
  root.appendChild(KP.row([h('label', {}, [cb.upper, ' A–Z']), h('label', {}, [cb.lower, ' a–z']), h('label', {}, [cb.digits, ' 0–9']), h('label', {}, [cb.symbols, ' !@#$']), h('label', {}, [noAmb, ' Avoid look-alikes (I, l, O, 0)'])]));
  root.appendChild(h('small', { text: 'Passwords are made on your device with your browser\'s secure random generator. They are never sent or saved anywhere.' }));
  gen();
});
