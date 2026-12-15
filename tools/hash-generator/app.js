KP.mount(function (root) {
  var h = KP.h, ta = h('textarea', { class: 'kp-in kp-ta', rows: 5, placeholder: 'Type text, or choose a file below' }), out = h('div');
  var algs = ['SHA-1', 'SHA-256', 'SHA-384', 'SHA-512'], upper = h('input', { type: 'checkbox' });
  function hex(buf) { var s = Array.from(new Uint8Array(buf), function (b) { return ('0' + b.toString(16)).slice(-2); }).join(''); return upper.checked ? s.toUpperCase() : s; }
  function show(data, label) {
    out.innerHTML = ''; out.appendChild(h('p', { class: 'kp-note', text: label }));
    algs.forEach(function (a) {
      crypto.subtle.digest(a, data).then(function (d) {
        var v = hex(d), b = KP.btn('Copy', function () { KP.copy(v, b); }, 'ghost');
        out.appendChild(h('div', { class: 'kp-fancy-row' }, [h('small', { text: a }), h('code', { class: 'kp-fancy-t', text: v, style: { fontSize: '.85rem' } }), b]));
      });
    });
  }
  function fromText() { show(new TextEncoder().encode(ta.value), 'Hashes of the text (UTF-8)'); }
  ta.addEventListener('input', fromText); upper.addEventListener('change', fromText);
  if (!window.crypto || !crypto.subtle) { root.appendChild(KP.card([h('p', { text: 'Your browser does not support the Web Crypto API on this page.' })])); return; }
  root.appendChild(KP.card([ta, h('label', {}, [upper, ' Upper case']), KP.drop({ label: 'Or drop a file to hash it (stays on your device)', onfiles: function (f) { f[0].arrayBuffer().then(function (b) { show(b, 'Hashes of ' + f[0].name + ' (' + KP.bytes(f[0].size) + ')'); }); } }), out]));
  ta.value = 'hello'; fromText();
});
