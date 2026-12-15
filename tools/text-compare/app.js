KP.mount(function (root) {
  var h = KP.h;
  var a = h('textarea', { class: 'kp-in kp-ta', rows: 8, placeholder: 'Original text' }), b = h('textarea', { class: 'kp-in kp-ta', rows: 8, placeholder: 'Changed text' });
  var mode = KP.select([['line', 'Compare lines'], ['word', 'Compare words']]);
  var ign = h('input', { type: 'checkbox' }), out = h('div', { class: 'kp-diff' }), stat = h('p', { class: 'kp-note' });
  function split(t) { if (ign.checked) t = t.toLowerCase(); return mode.value === 'line' ? t.split('\n') : t.split(/(\s+)/); }
  function run() {
    var x = split(a.value), y = split(b.value), n = x.length, m = y.length;
    if (n * m > 4e6) { out.textContent = 'Text is too long to compare here. Try comparing lines.'; return; }
    var dp = []; for (var i = 0; i <= n; i++) { dp.push(new Uint32Array(m + 1)); }
    for (i = n - 1; i >= 0; i--) for (var j = m - 1; j >= 0; j--) dp[i][j] = x[i] === y[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    var ox = a.value.split(mode.value === 'line' ? '\n' : /(\s+)/), oy = b.value.split(mode.value === 'line' ? '\n' : /(\s+)/);
    out.innerHTML = ''; i = 0; j = 0; var add = 0, del = 0, sep = mode.value === 'line' ? '\n' : '';
    function put(cls, t) { out.appendChild(h(cls ? 'span' : 'span', { class: cls, text: t + sep })); }
    while (i < n && j < m) {
      if (x[i] === y[j]) { put('', oy[j]); i++; j++; }
      else if (dp[i + 1][j] >= dp[i][j + 1]) { put('kp-del', ox[i]); i++; del++; }
      else { put('kp-add', oy[j]); j++; add++; }
    }
    while (i < n) { put('kp-del', ox[i++]); del++; }
    while (j < m) { put('kp-add', oy[j++]); add++; }
    stat.textContent = (add || del) ? add + ' added, ' + del + ' removed (' + (mode.value === 'line' ? 'lines' : 'words') + ')' : 'The texts are the same.';
  }
  root.appendChild(KP.card([KP.row([KP.field('Original', a), KP.field('Changed', b)], 'kp-two'),
    KP.row([mode, h('label', {}, [ign, ' Ignore upper/lower case']), KP.btn('Compare', run)]), stat, out]));
});
