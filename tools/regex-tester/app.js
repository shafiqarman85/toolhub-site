KP.mount(function (root) {
  var h = KP.h, pat = KP.input({ value: '\\b\\w+@\\w+\\.\\w+\\b', placeholder: 'Pattern' }), flags = KP.input({ value: 'g', style: { maxWidth: '90px' } });
  var ta = h('textarea', { class: 'kp-in kp-ta', rows: 6 }); ta.value = 'Write to hello@example.com or support@kitpearl.com for help.';
  var view = h('div', { class: 'kp-diff' }), info = h('p', { class: 'kp-note' }), list = h('table', { class: 'kp-table' });
  var rep = KP.input({ placeholder: 'Replace with (optional, $1 for groups)' }), repOut = h('div', { class: 'kp-diff' });
  function esc(s) { return s.replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }); }
  function run() {
    var re; list.innerHTML = '';
    try { re = new RegExp(pat.value, flags.value.replace(/[^gimsuy]/g, '')); } catch (e) { info.textContent = 'Error: ' + e.message; view.textContent = ta.value; return; }
    var s = ta.value, html = '', last = 0, n = 0, m, g = re.global ? re : new RegExp(re.source, re.flags + 'g');
    while ((m = g.exec(s)) && n < 5000) {
      if (m[0] === '') { g.lastIndex++; continue; }
      html += esc(s.slice(last, m.index)) + '<mark>' + esc(m[0]) + '</mark>'; last = m.index + m[0].length; n++;
      list.appendChild(h('tr', {}, [h('td', { text: '#' + n + ' at ' + m.index }), h('td', { text: m[0] + (m.length > 1 ? '   groups: ' + m.slice(1).join(' | ') : '') })]));
      if (!re.global) break;
    }
    view.innerHTML = html + esc(s.slice(last)); info.textContent = n + ' match' + (n === 1 ? '' : 'es');
    repOut.textContent = rep.value ? s.replace(re, rep.value) : '';
  }
  [pat, flags, ta, rep].forEach(function (e) { e.addEventListener('input', run); });
  root.appendChild(KP.card([KP.row([KP.field('Regular expression', pat), KP.field('Flags', flags)]), KP.field('Test text', ta), info, view, list, KP.field('Replace', rep), repOut]));
  run();
});
