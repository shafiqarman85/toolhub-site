KP.mount(function (root) {
  var h = KP.h;
  var ta = h('textarea', { placeholder: 'Type or paste your text here…', 'aria-label': 'Your text' });
  ta.value = KP.store.get('wc-text', '');
  var stats = h('div', { class: 'kp-stats' });
  var dens = h('div', { class: 'kp-box' });
  function stat(n, l) { return h('div', { class: 'kp-stat' }, [h('b', { text: n }), h('span', { text: l })]); }
  function run() {
    var t = ta.value; KP.store.set('wc-text', t.slice(0, 20000));
    var words = (t.match(/[\p{L}\p{N}'’-]+/gu) || []);
    var sentences = t.split(/[.!?।]+(\s|$)/).filter(function (s) { return s && s.trim().length > 1; }).length;
    var paras = t.split(/\n\s*\n/).filter(function (p) { return p.trim(); }).length;
    var mins = words.length / 238;
    stats.innerHTML = '';
    [[words.length, 'Words'], [t.length, 'Characters'], [t.replace(/\s/g, '').length, 'Without spaces'], [sentences, 'Sentences'], [paras, 'Paragraphs'],
     [mins < 1 ? Math.ceil(mins * 60) + ' sec' : Math.round(mins) + ' min', 'Reading time'], [Math.round(words.length / 130) + ' min', 'Speaking time']]
      .forEach(function (s) { stats.appendChild(stat(s[0], s[1])); });
    var stop = ' the a an and or of to in is it that for on with as was are be this at by from i you he she we they not but have has had his her its their our your my me';
    var freq = {};
    words.forEach(function (w) { w = w.toLowerCase(); if (w.length > 2 && stop.indexOf(' ' + w + ' ') === -1) freq[w] = (freq[w] || 0) + 1; });
    var top = Object.keys(freq).sort(function (a, b) { return freq[b] - freq[a]; }).slice(0, 10);
    dens.innerHTML = '';
    dens.appendChild(h('b', { text: 'Top keywords' }));
    if (!top.length) dens.appendChild(h('p', { text: 'Start typing to see your most used words.' }));
    else dens.appendChild(h('p', { text: top.map(function (w) { return w + ' (' + freq[w] + ')'; }).join(' · ') }));
  }
  ta.addEventListener('input', run);
  root.appendChild(ta);
  var copyB = KP.btn('Copy text', function () { KP.copy(ta.value, copyB); }, 'ghost');
  root.appendChild(KP.row([copyB, KP.btn('Clear', function () { ta.value = ''; run(); ta.focus(); }, 'ghost')]));
  root.appendChild(stats); root.appendChild(dens);
  run();
});
