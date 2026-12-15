KP.mount(function (root) {
  var h = KP.h, file = null, info = h('p', { class: 'kp-note' }), st = KP.pdf.status(), deg = KP.select([['90', '90° clockwise'], ['180', '180°'], ['270', '90° anti-clockwise']]), rng = KP.input({ placeholder: 'All pages, or e.g. 1, 3-5' });
  var go = KP.btn('Rotate & download', function () {
    if (!file) { st.textContent = 'Choose a PDF first.'; return; }
    KP.pdf.busy(go, true);
    KP.pdf.load(file).then(function (doc) {
      var n = doc.getPageCount(), idx = rng.value.trim() ? KP.pdf.ranges(rng.value, n) : doc.getPageIndices();
      idx.forEach(function (i) { var p = doc.getPage(i); p.setRotation(PDFLib.degrees((p.getRotation().angle + +deg.value) % 360)); });
      return KP.pdf.save(doc, KP.pdf.base(file.name) + '-rotated.pdf').then(function () { st.textContent = 'Rotated ' + idx.length + ' of ' + n + ' pages.'; });
    }).catch(function (e) { st.textContent = 'Error: ' + e.message; }).then(function () { KP.pdf.busy(go, false); });
  });
  root.appendChild(KP.card([KP.drop({ accept: 'application/pdf,.pdf', label: 'Choose a PDF or drop it here', onfiles: function (f) { file = f[0]; KP.pdf.load(file).then(function (d) { info.textContent = file.name + ' · ' + d.getPageCount() + ' pages'; }).catch(function (e) { info.textContent = 'Could not read: ' + e.message; }); } }), info, KP.row([KP.field('Rotate', deg), KP.field('Pages', rng)]), go, st]));
});
