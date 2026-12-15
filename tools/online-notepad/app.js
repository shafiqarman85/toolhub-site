KP.mount(function (root) {
  var h = KP.h, notes = KP.store.get('notes', null) || [{ id: Date.now(), title: 'My first note', body: '' }], cur = 0;
  var sel = h('select', { class: 'kp-in' }), title = KP.input({ placeholder: 'Title' }), ta = h('textarea', { class: 'kp-in kp-ta kp-note-ta', rows: 16, placeholder: 'Write anything. It is saved automatically in this browser.' }), st = h('p', { class: 'kp-note' }), saveT;
  function list() { sel.innerHTML = ''; notes.forEach(function (n, i) { sel.appendChild(h('option', { value: i, text: n.title || 'Untitled' })); }); sel.value = cur; }
  function load() { title.value = notes[cur].title; ta.value = notes[cur].body; count(); }
  function count() { var t = ta.value; st.textContent = (t.trim() ? t.trim().split(/\s+/).length : 0) + ' words · ' + t.length + ' characters · saved in this browser only'; }
  function save() { notes[cur].title = title.value; notes[cur].body = ta.value; KP.store.set('notes', notes); list(); count(); }
  [title, ta].forEach(function (e) { e.addEventListener('input', function () { clearTimeout(saveT); saveT = setTimeout(save, 300); count(); }); });
  sel.addEventListener('change', function () { save(); cur = +sel.value; load(); });
  root.appendChild(KP.card([KP.row([sel, KP.btn('+ New note', function () { save(); notes.push({ id: Date.now(), title: 'Note ' + (notes.length + 1), body: '' }); cur = notes.length - 1; KP.store.set('notes', notes); list(); load(); title.focus(); }), KP.btn('Delete', function () { if (!confirm('Delete this note?')) return; notes.splice(cur, 1); if (!notes.length) notes.push({ id: Date.now(), title: 'Note', body: '' }); cur = 0; KP.store.set('notes', notes); list(); load(); }, 'ghost')]),
    title, ta, st, KP.row([KP.btn('Download .txt', function () { KP.download(ta.value, (title.value || 'note').replace(/[^\w\- ]+/g, '') + '.txt'); }, 'ghost'), KP.btn('Copy', function (e) { KP.copy(ta.value, e.target); }, 'ghost'), KP.btn('Print', function () { var w = window.open('', '_blank'); w.document.write('<pre style="white-space:pre-wrap;font:14px/1.5 sans-serif">' + ta.value.replace(/[&<]/g, function (c) { return c === '&' ? '&amp;' : '&lt;'; }) + '</pre>'); w.document.close(); w.print(); }, 'ghost')])]));
  list(); load();
});
