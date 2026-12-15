KP.mount(function (root) {
  var h = KP.h;
  var inp = h('textarea', { placeholder: 'Paste your list here, one item per line…', 'aria-label': 'Your list' });
  var out = h('textarea', { readonly: true, 'aria-label': 'Result' });
  var cs = h('input', { type: 'checkbox' }), trim = h('input', { type: 'checkbox', checked: true }), empty = h('input', { type: 'checkbox', checked: true }), sort = KP.select([['none', 'Keep original order'], ['az', 'Sort A → Z'], ['za', 'Sort Z → A'], ['num', 'Sort numbers small → big']]);
  var info = h('p', { class: 'kp-box' });
  function run() {
    var lines = inp.value.split(/\r?\n/), seen = {}, res = [], dup = 0;
    lines.forEach(function (l) {
      var v = trim.checked ? l.trim() : l;
      if (empty.checked && !v.trim()) return;
      var k = cs.checked ? v : v.toLowerCase();
      if (seen[k]) { dup++; return; }
      seen[k] = 1; res.push(v);
    });
    if (sort.value === 'az') res.sort(function (a, b) { return a.localeCompare(b); });
    if (sort.value === 'za') res.sort(function (a, b) { return b.localeCompare(a); });
    if (sort.value === 'num') res.sort(function (a, b) { return KP.num(a) - KP.num(b); });
    out.value = res.join('\n');
    info.textContent = lines.length + ' lines in · ' + res.length + ' unique lines out · ' + dup + ' duplicates removed';
  }
  [inp, cs, trim, empty, sort].forEach(function (e) { e.addEventListener('input', run); e.addEventListener('change', run); });
  function opt(cb, t) { return h('label', { style: { display: 'flex', gap: '6px', alignItems: 'center' } }, [cb, t]); }
  var copyB = KP.btn('Copy result', function () { KP.copy(out.value, copyB); });
  root.appendChild(KP.field('Your list', inp));
  root.appendChild(KP.row([opt(trim, 'Trim spaces'), opt(empty, 'Remove empty lines'), opt(cs, 'Case sensitive'), sort]));
  root.appendChild(info);
  root.appendChild(KP.field('Result', out));
  root.appendChild(KP.row([copyB, KP.btn('Download .txt', function () { KP.download(out.value, 'unique-lines.txt'); }, 'ghost')]));
  run();
});
