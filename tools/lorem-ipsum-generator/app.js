KP.mount(function (root) {
  var h = KP.h;
  var W = 'lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam quis nostrud exercitation ullamco laboris nisi aliquip ex ea commodo consequat duis aute irure in reprehenderit voluptate velit esse cillum fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt culpa qui officia deserunt mollit anim id est laborum'.split(' ');
  function r(n) { return Math.floor(Math.random() * n); }
  function sentence() { var n = 7 + r(9), s = []; for (var i = 0; i < n; i++) s.push(W[r(W.length)]); if (n > 9) s[4] += ','; var t = s.join(' '); return t.charAt(0).toUpperCase() + t.slice(1) + '.'; }
  function para() { var n = 4 + r(4), s = []; for (var i = 0; i < n; i++) s.push(sentence()); return s.join(' '); }
  var count = KP.input({ type: 'number', min: 1, max: 100, value: 3 });
  var kind = KP.select([['p', 'Paragraphs'], ['s', 'Sentences'], ['w', 'Words']]);
  var start = h('input', { type: 'checkbox', checked: true });
  var html = h('input', { type: 'checkbox' });
  var out = h('textarea', { readonly: true, 'aria-label': 'Generated text' });
  function gen() {
    var n = Math.max(1, Math.min(100, parseInt(count.value, 10) || 1)), parts = [];
    if (kind.value === 'p') for (var i = 0; i < n; i++) parts.push(para());
    else if (kind.value === 's') { for (var j = 0; j < n; j++) parts.push(sentence()); parts = [parts.join(' ')]; }
    else { var w = []; for (var k = 0; k < n; k++) w.push(W[r(W.length)]); parts = [w.join(' ')]; }
    if (start.checked) parts[0] = 'Lorem ipsum dolor sit amet, ' + parts[0].charAt(0).toLowerCase() + parts[0].slice(1);
    out.value = html.checked ? parts.map(function (p) { return '<p>' + p + '</p>'; }).join('\n') : parts.join('\n\n');
  }
  var copyB = KP.btn('Copy', function () { KP.copy(out.value, copyB); }, 'ghost');
  root.appendChild(KP.row([KP.field('How many', count), KP.field('Of', kind)]));
  root.appendChild(KP.row([h('label', {}, [start, ' Start with "Lorem ipsum"']), h('label', {}, [html, ' Wrap in <p> tags'])]));
  root.appendChild(KP.row([KP.btn('Generate', gen), copyB]));
  root.appendChild(h('div', { class: 'kp-out' }, [out]));
  gen();
});
