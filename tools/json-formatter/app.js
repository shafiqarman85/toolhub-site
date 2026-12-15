KP.mount(function (root) {
  var h = KP.h;
  var inp = h('textarea', { placeholder: '{"paste": "your JSON here"}', spellcheck: 'false', style: { fontFamily: 'ui-monospace,Consolas,monospace' } });
  var out = h('textarea', { readonly: true, spellcheck: 'false', style: { fontFamily: 'ui-monospace,Consolas,monospace' } });
  var ind = KP.select([['2', '2 spaces'], ['4', '4 spaces'], ['tab', 'Tab']]);
  var msg = h('p');
  function parse() {
    try { var v = JSON.parse(inp.value); msg.className = ''; msg.textContent = '✅ Valid JSON'; return v; }
    catch (e) {
      var m = /position (\d+)/.exec(e.message), where = '';
      if (m) { var pos = +m[1], before = inp.value.slice(0, pos); where = ' (line ' + (before.split('\n').length) + ', column ' + (pos - before.lastIndexOf('\n')) + ')'; }
      msg.className = 'kp-err'; msg.textContent = '❌ ' + e.message + where; return undefined;
    }
  }
  function fmt() { var v = parse(); if (v !== undefined) out.value = JSON.stringify(v, null, ind.value === 'tab' ? '\t' : +ind.value); }
  function mini() { var v = parse(); if (v !== undefined) out.value = JSON.stringify(v); }
  function sortKeys(v) { if (Array.isArray(v)) return v.map(sortKeys); if (v && typeof v === 'object') { var o = {}; Object.keys(v).sort().forEach(function (k) { o[k] = sortKeys(v[k]); }); return o; } return v; }
  var copyB = KP.btn('Copy result', function () { KP.copy(out.value, copyB); }, 'ghost');
  root.appendChild(KP.field('Input JSON', inp));
  root.appendChild(KP.row([KP.btn('Format / beautify', fmt), KP.btn('Minify', mini, 'ghost'), KP.btn('Sort keys', function () { var v = parse(); if (v !== undefined) out.value = JSON.stringify(sortKeys(v), null, 2); }, 'ghost'), KP.btn('Validate', parse, 'ghost'), KP.field('Indent', ind)]));
  root.appendChild(msg);
  root.appendChild(KP.field('Result', out));
  root.appendChild(KP.row([copyB, KP.btn('Download .json', function () { KP.download(out.value, 'data.json', 'application/json'); }, 'ghost')]));
});
