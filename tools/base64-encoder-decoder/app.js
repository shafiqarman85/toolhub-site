KP.mount(function (root) {
  var h = KP.h;
  var inp = h('textarea', { placeholder: 'Type text to encode, or paste Base64 to decode…', spellcheck: 'false' });
  var out = h('textarea', { readonly: true, spellcheck: 'false' });
  var urlSafe = h('input', { type: 'checkbox' }), msg = h('p');
  function enc() {
    msg.textContent = '';
    var bytes = new TextEncoder().encode(inp.value), bin = '';
    bytes.forEach(function (b) { bin += String.fromCharCode(b); });
    var s = btoa(bin); if (urlSafe.checked) s = s.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    out.value = s;
  }
  function dec() {
    msg.textContent = '';
    try {
      var s = inp.value.trim().replace(/^data:[^,]*,/, '').replace(/-/g, '+').replace(/_/g, '/').replace(/\s/g, '');
      while (s.length % 4) s += '=';
      var bin = atob(s), arr = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
      out.value = new TextDecoder().decode(arr);
    } catch (e) { msg.className = 'kp-err'; msg.textContent = 'That is not valid Base64 text.'; }
  }
  var fileOut = h('div');
  var copyB = KP.btn('Copy result', function () { KP.copy(out.value, copyB); }, 'ghost');
  root.appendChild(KP.field('Input', inp));
  root.appendChild(KP.row([KP.btn('Encode → Base64', enc), KP.btn('Decode ← Base64', dec, 'ghost'), h('label', {}, [urlSafe, ' URL-safe'])]));
  root.appendChild(msg); root.appendChild(KP.field('Result', out)); root.appendChild(copyB);
  root.appendChild(h('h3', { text: 'Turn a file into a Base64 data URL' }));
  root.appendChild(KP.drop({ label: 'Choose a file (image, PDF, font…)', onfiles: function (fs) {
    var r = new FileReader(); r.onload = function () { out.value = r.result; fileOut.textContent = fs[0].name + ' → ' + KP.bytes(r.result.length) + ' of text'; };
    r.readAsDataURL(fs[0]);
  } }));
  root.appendChild(fileOut);
});
