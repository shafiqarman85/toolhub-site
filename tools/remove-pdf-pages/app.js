KP.mount(function (root) {
  var h = KP.h, file = null, info = h('p', { class: 'kp-note' }), st = KP.pdf.status(), rng = KP.input({ placeholder: 'Pages to remove, e.g. 2, 5-7' }), mode = KP.select([['remove', 'Remove these pages'], ['keep', 'Keep only these pages']]);
  var go = KP.btn('Apply & download', function () {
    if (!file) { st.textContent = 'Choose a PDF first.'; return; }
    KP.pdf.busy(go, true);
    KP.pdf.load(file).then(function (doc) {
      var n = doc.getPageCount(), sel = KP.pdf.ranges(rng.value, n), keep = mode.value === 'keep' ? sel : doc.getPageIndices().filter(function (i) { return sel.indexOf(i) < 0; });
      if (!keep.length) throw new Error('That would leave no pages.');
      return PDFLib.PDFDocument.create().then(function (o) { return o.copyPages(doc, keep).then(function (p) { p.forEach(function (x) { o.addPage(x); }); return KP.pdf.save(o, KP.pdf.base(file.name) + '-edited.pdf').then(function () { st.textContent = 'Done: ' + keep.length + ' of ' + n + ' pages kept.'; }); }); });
    }).catch(function (e) { st.textContent = 'Error: ' + e.message; }).then(function () { KP.pdf.busy(go, false); });
  });
  root.appendChild(KP.card([KP.drop({ accept: 'application/pdf,.pdf', label: 'Choose a PDF or drop it here', onfiles: function (f) { file = f[0]; KP.pdf.load(file).then(function (d) { info.textContent = file.name + ' · ' + d.getPageCount() + ' pages'; }).catch(function (e) { info.textContent = 'Could not read: ' + e.message; }); } }), info, KP.row([KP.field('Mode', mode), KP.field('Pages', rng)]), go, st]));
});
