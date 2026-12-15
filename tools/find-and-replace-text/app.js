KP.mount(function (root) {
  var h = KP.h, ta = h('textarea', { class: 'kp-in kp-ta', rows: 10, placeholder: 'Paste your text here' });
  ta.value = KP.store.get('far:text', '');
  var f = KP.input({ placeholder: 'Find' }), r = KP.input({ placeholder: 'Replace with' });
  var cs = h('input', { type: 'checkbox' }), ww = h('input', { type: 'checkbox' }), rx = h('input', { type: 'checkbox' });
  var note = h('p', { class: 'kp-note' });
  function pattern() {
    var s = f.value; if (!s) return null;
    if (!rx.checked) s = s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    if (ww.checked) s = '\\b' + s + '\\b';
    try { return new RegExp(s, cs.checked ? 'g' : 'gi'); } catch (e) { note.textContent = 'Pattern error: ' + e.message; return null; }
  }
  function count() { var p = pattern(); note.textContent = p ? ((ta.value.match(p) || []).length + ' matches') : ''; }
  function rep() { var p = pattern(); if (!p) return; var n = (ta.value.match(p) || []).length; ta.value = ta.value.replace(p, rx.checked ? r.value : r.value.replace(/\$/g, '$$$$')); KP.store.set('far:text', ta.value); note.textContent = n + ' replaced.'; }
  [f, cs, ww, rx].forEach(function (e) { e.addEventListener('input', count); e.addEventListener('change', count); });
  ta.addEventListener('input', function () { KP.store.set('far:text', ta.value); count(); });
  var cp = KP.btn('Copy text', function () { KP.copy(ta.value, cp); }, 'ghost');
  root.appendChild(KP.card([ta, KP.row([KP.field('Find', f), KP.field('Replace with', r)], 'kp-two'),
    KP.row([h('label', {}, [cs, ' Match case']), h('label', {}, [ww, ' Whole words']), h('label', {}, [rx, ' Regular expression'])]),
    KP.row([KP.btn('Replace all', rep), cp, KP.btn('Download .txt', function () { KP.download(ta.value, 'text.txt'); }, 'ghost')]), note]));
});
