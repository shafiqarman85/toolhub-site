KP.mount(function (root) {
  var h = KP.h, items = KP.store.get('todo', []), filter = 'all', ul = h('ul', { class: 'kp-todo' }), inp = KP.input({ placeholder: 'Add a task and press Enter' }), info = h('p', { class: 'kp-note' });
  function save() { KP.store.set('todo', items); draw(); }
  function draw() {
    ul.innerHTML = '';
    items.forEach(function (t, i) {
      if (filter === 'open' && t.done || filter === 'done' && !t.done) return;
      var cb = h('input', { type: 'checkbox', checked: t.done, onchange: function () { t.done = cb.checked; save(); } });
      var span = h('span', { text: t.text, contenteditable: 'true', class: t.done ? 'done' : '', onblur: function () { t.text = span.textContent.trim() || t.text; save(); } });
      ul.appendChild(h('li', {}, [cb, span, KP.btn('↑', function () { if (i) { items.splice(i - 1, 0, items.splice(i, 1)[0]); save(); } }, 'ghost'), KP.btn('✕', function () { items.splice(i, 1); save(); }, 'ghost')]));
    });
    var open = items.filter(function (t) { return !t.done; }).length; info.textContent = open + ' to do · ' + (items.length - open) + ' done · saved in this browser';
  }
  inp.addEventListener('keydown', function (e) { if (e.key === 'Enter' && inp.value.trim()) { items.push({ text: inp.value.trim(), done: false }); inp.value = ''; save(); } });
  var fb = ['all', 'open', 'done'].map(function (f) { return KP.btn({ all: 'All', open: 'To do', done: 'Done' }[f], function () { filter = f; draw(); }, 'ghost'); });
  root.appendChild(KP.card([KP.row([inp, KP.btn('Add', function () { if (inp.value.trim()) { items.push({ text: inp.value.trim(), done: false }); inp.value = ''; save(); } })]), KP.row(fb.concat([KP.btn('Clear done', function () { items = items.filter(function (t) { return !t.done; }); save(); }, 'ghost')])), ul, info]));
  draw();
});
