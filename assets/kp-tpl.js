/* KitPearl document templates: form on the left, live paper preview, Word download and print/PDF.
   KP.tpl(root, { key, title, fields:[{k,label,type,value,options,hint}], langs:[['en','English'],['bn','বাংলা']], rows:{k,cols:[{k,label,type}],value:[...]}, render:function(v, e, lang){ return html } }) */
(function () {
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function nl(s) { return esc(s).replace(/\n/g, '<br>'); }
  function fdate(d, lang) { if (!d) return ''; var x = new Date(d + 'T12:00:00'); if (isNaN(x)) return esc(d); return x.toLocaleDateString(lang === 'bn' ? 'bn-BD' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }); }
  KP.tplEsc = esc;
  KP.tpl = function (root, o) {
    var h = KP.h, store = 'tpl:' + o.key, v = KP.store.get(store, null) || {}, lang = v.__lang || (o.langs ? o.langs[0][0] : 'en');
    o.fields.forEach(function (f) { if (v[f.k] == null) v[f.k] = typeof f.value === 'function' ? f.value() : (f.value || ''); });
    if (o.rows && !v[o.rows.k]) v[o.rows.k] = JSON.parse(JSON.stringify(o.rows.value || []));
    var form = h('div', { class: 'kp-tpl-form' }), paper = h('div', { class: 'kp-paper', id: 'kp-paper' });
    function save() { v.__lang = lang; KP.store.set(store, v); }
    function e(k) { return esc(v[k]); }
    e.nl = function (k) { return nl(v[k]); }; e.date = function (k) { return fdate(v[k], lang); }; e.raw = function (k) { return v[k]; };
    function draw() { paper.innerHTML = o.render(v, e, lang); save(); }
    if (o.langs) { var ls = KP.select(o.langs); ls.value = lang; ls.addEventListener('change', function () { lang = ls.value; build(); draw(); }); form.appendChild(KP.field('Language / ভাষা', ls)); }
    var fwrap = h('div'); form.appendChild(fwrap);
    function build() {
      fwrap.innerHTML = '';
      o.fields.forEach(function (f) {
        if (f.lang && f.lang !== lang) return;
        var inp = f.type === 'textarea' ? h('textarea', { class: 'kp-in kp-ta', rows: f.rows || 4 }) : f.type === 'select' ? KP.select(f.options) : KP.input({ type: f.type || 'text', step: 'any' });
        inp.value = v[f.k]; inp.addEventListener('input', function () { v[f.k] = inp.value; draw(); }); inp.addEventListener('change', function () { v[f.k] = inp.value; draw(); });
        fwrap.appendChild(KP.field(typeof f.label === 'object' ? (f.label[lang] || f.label.en) : f.label, inp, f.hint));
      });
      if (o.rows) {
        var box = h('div', { class: 'kp-tpl-rows' }), list = v[o.rows.k];
        box.appendChild(h('b', { text: o.rows.label || 'Items' }));
        list.forEach(function (r, i) {
          var row = h('div', { class: 'kp-tpl-row' });
          o.rows.cols.forEach(function (c) { var inp = KP.input({ type: c.type || 'text', step: 'any', placeholder: c.label, 'aria-label': c.label, style: { flex: c.flex || 1 } }); inp.value = r[c.k] == null ? '' : r[c.k]; inp.addEventListener('input', function () { r[c.k] = inp.value; draw(); }); row.appendChild(inp); });
          row.appendChild(KP.btn('✕', function () { list.splice(i, 1); build(); draw(); }, 'ghost'));
          box.appendChild(row);
        });
        box.appendChild(KP.btn('+ Add line', function () { var r = {}; o.rows.cols.forEach(function (c) { r[c.k] = c.type === 'number' ? 0 : ''; }); list.push(r); build(); draw(); }, 'ghost'));
        fwrap.appendChild(box);
      }
    }
    function docHTML() { return '<html><head><meta charset="utf-8"><title>' + esc(o.title) + '</title><style>body{font-family:Calibri,Arial,"Noto Sans Bengali",sans-serif;font-size:12pt;line-height:1.5;color:#111}h1{font-size:18pt;margin:0 0 4pt}h2{font-size:13pt;border-bottom:1px solid #999;margin:14pt 0 4pt}table{border-collapse:collapse;width:100%}td,th{border:1px solid #bbb;padding:4pt 6pt;text-align:left}.r{text-align:right}.muted{color:#555}.sig{margin-top:40pt}</style></head><body>' + paper.innerHTML + '</body></html>'; }
    var bar = KP.row([
      KP.btn('⬇ Download Word (.doc)', function () { KP.download(new Blob(['﻿' + docHTML()], { type: 'application/msword' }), (o.file || o.key) + '.doc'); }),
      KP.btn('🖨 Print / Save as PDF', function () { var f = h('iframe', { style: { position: 'fixed', right: '0', bottom: '0', width: '0', height: '0', border: '0' } }); document.body.appendChild(f); f.contentDocument.open(); f.contentDocument.write(docHTML()); f.contentDocument.close(); setTimeout(function () { f.contentWindow.focus(); f.contentWindow.print(); setTimeout(function () { f.remove(); }, 1500); }, 300); }, 'ghost'),
      KP.btn('Copy text', function (ev) { KP.copy(paper.innerText, ev.target); }, 'ghost'),
      KP.btn('Reset', function () { if (!confirm('Clear your changes and start again?')) return; KP.store.set(store, null); root.innerHTML = ''; KP.tpl(root, o); }, 'ghost')
    ]);
    root.appendChild(bar);
    root.appendChild(h('div', { class: 'kp-tpl' }, [form, h('div', { class: 'kp-paper-wrap' }, [paper])]));
    root.appendChild(h('p', { class: 'kp-note', text: 'Your details are saved only in this browser. Check every detail before you send or sign the document.' }));
    build(); draw();
  };
})();
