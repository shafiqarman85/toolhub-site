KP.mount(function (root) {
  var h = KP.h, n = KP.input({ type: 'number', value: 5, min: 1, max: 1000 }), up = h('input', { type: 'checkbox' }), nod = h('input', { type: 'checkbox' });
  var out = h('textarea', { class: 'kp-in kp-ta', rows: 8, readonly: true });
  function v4() {
    if (crypto.randomUUID) return crypto.randomUUID();
    var b = crypto.getRandomValues(new Uint8Array(16)); b[6] = (b[6] & 15) | 64; b[8] = (b[8] & 63) | 128;
    var x = Array.from(b, function (y) { return ('0' + y.toString(16)).slice(-2); }).join('');
    return x.slice(0, 8) + '-' + x.slice(8, 12) + '-' + x.slice(12, 16) + '-' + x.slice(16, 20) + '-' + x.slice(20);
  }
  function gen() { var c = Math.min(1000, Math.max(1, +n.value || 1)), r = []; for (var i = 0; i < c; i++) { var u = v4(); if (nod.checked) u = u.replace(/-/g, ''); if (up.checked) u = u.toUpperCase(); r.push(u); } out.value = r.join('\n'); }
  var cp = KP.btn('Copy all', function () { KP.copy(out.value, cp); }, 'ghost');
  root.appendChild(KP.card([KP.row([KP.field('How many', n), h('label', {}, [up, ' Upper case']), h('label', {}, [nod, ' No hyphens'])]), KP.row([KP.btn('Generate', gen), cp, KP.btn('Download .txt', function () { KP.download(out.value, 'uuids.txt'); }, 'ghost')]), out]));
  gen();
});
