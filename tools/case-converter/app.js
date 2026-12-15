KP.mount(function (root) {
  var h = KP.h;
  var ta = h('textarea', { placeholder: 'Paste your text here, then pick a case below…', 'aria-label': 'Your text' });
  function words(s) { return s.replace(/([a-z])([A-Z])/g, '$1 $2').split(/[^\p{L}\p{N}]+/u).filter(Boolean); }
  var small = ' a an and as at but by for in nor of on or so the to up yet ';
  var modes = [
    ['UPPER CASE', function (s) { return s.toUpperCase(); }],
    ['lower case', function (s) { return s.toLowerCase(); }],
    ['Sentence case', function (s) { return s.toLowerCase().replace(/(^\s*|[.!?]\s+)(\p{L})/gu, function (m, a, b) { return a + b.toUpperCase(); }); }],
    ['Title Case', function (s) { return s.toLowerCase().replace(/[\p{L}'’]+/gu, function (w, i) { return (i > 0 && small.indexOf(' ' + w + ' ') !== -1) ? w : w.charAt(0).toUpperCase() + w.slice(1); }); }],
    ['Capitalize Each Word', function (s) { return s.toLowerCase().replace(/(^|\s)(\p{L})/gu, function (m, a, b) { return a + b.toUpperCase(); }); }],
    ['aLtErNaTiNg', function (s) { var i = 0; return s.replace(/\p{L}/gu, function (c) { return (i++ % 2) ? c.toUpperCase() : c.toLowerCase(); }); }],
    ['iNVERSE', function (s) { return s.replace(/\p{L}/gu, function (c) { return c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase(); }); }],
    ['camelCase', function (s) { return words(s).map(function (w, i) { w = w.toLowerCase(); return i ? w.charAt(0).toUpperCase() + w.slice(1) : w; }).join(''); }],
    ['PascalCase', function (s) { return words(s).map(function (w) { w = w.toLowerCase(); return w.charAt(0).toUpperCase() + w.slice(1); }).join(''); }],
    ['snake_case', function (s) { return words(s).join('_').toLowerCase(); }],
    ['kebab-case', function (s) { return words(s).join('-').toLowerCase(); }],
    ['CONSTANT_CASE', function (s) { return words(s).join('_').toUpperCase(); }]
  ];
  var bar = h('div', { class: 'kp-row' });
  modes.forEach(function (m) { bar.appendChild(KP.btn(m[0], function () { ta.value = m[1](ta.value); }, 'ghost')); });
  var copyB = KP.btn('Copy result', function () { KP.copy(ta.value, copyB); });
  root.appendChild(ta); root.appendChild(bar);
  root.appendChild(KP.row([copyB, KP.btn('Download .txt', function () { KP.download(ta.value, 'converted-text.txt'); }, 'ghost'), KP.btn('Clear', function () { ta.value = ''; }, 'ghost')], 'kp-out'));
});
