KP.mount(function (root) {
  var h = KP.h, a = h('textarea', { class: 'kp-in kp-ta', rows: 6, placeholder: 'Text or URL' }), b = h('textarea', { class: 'kp-in kp-ta', rows: 6, readonly: true });
  var mode = KP.select([['comp', 'Component (encodeURIComponent)'], ['full', 'Full URL (encodeURI)']]), msg = h('p', { class: 'kp-note' });
  function go(enc) {
    msg.textContent = '';
    try { b.value = enc ? (mode.value === 'comp' ? encodeURIComponent(a.value) : encodeURI(a.value)) : (mode.value === 'comp' ? decodeURIComponent(a.value.replace(/\+/g, ' ')) : decodeURI(a.value)); }
    catch (e) { msg.textContent = 'This text is not valid percent-encoding: ' + e.message; }
  }
  var cp = KP.btn('Copy result', function () { KP.copy(b.value, cp); }, 'ghost');
  var parse = h('div');
  function showParts() {
    parse.innerHTML = '';
    try { var u = new URL(a.value.trim()); var rows = [['Protocol', u.protocol], ['Host', u.host], ['Path', u.pathname], ['Hash', u.hash]];
      u.searchParams.forEach(function (v, k) { rows.push(['Parameter: ' + k, v]); });
      var t = h('table', { class: 'kp-table' }); rows.forEach(function (r) { if (r[1]) t.appendChild(h('tr', {}, [h('td', { text: r[0] }), h('td', { text: r[1] })])); });
      parse.appendChild(h('b', { text: 'URL parts' })); parse.appendChild(t);
    } catch (e) {}
  }
  a.addEventListener('input', showParts);
  root.appendChild(KP.card([a, KP.field('Mode', mode), KP.row([KP.btn('Encode', function () { go(true); }), KP.btn('Decode', function () { go(false); })]), b, cp, msg, parse]));
});
