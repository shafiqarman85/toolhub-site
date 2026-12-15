KP.mount(function (root) {
  var h = KP.h, doc = null, name = '', info = h('p', { class: 'kp-note' }), st = KP.pdf.status();
  var mode = KP.select([['range', 'Extract pages into one PDF'], ['each', 'Every page as its own PDF'], ['every', 'Split every N pages']]), rng = KP.input({ value: '1-3', placeholder: 'e.g. 1-3, 5, 8-10' }), nEvery = KP.input({ type: 'number', value: 2, min: 1 });
  function part(idx, fname) { return PDFLib.PDFDocument.create().then(function (o) { return o.copyPages(doc, idx).then(function (p) { p.forEach(function (x) { o.addPage(x); }); return KP.pdf.save(o, fname); }); }); }
  var go = KP.btn('Split & download', function () {
    if (!doc) { st.textContent = 'Choose a PDF first.'; return; }
    var n = doc.getPageCount(), jobs = [];
    try {
      if (mode.value === 'range') jobs.push([KP.pdf.ranges(rng.value, n), name + '-pages.pdf']);
      else { var k = mode.value === 'each' ? 1 : Math.max(1, +nEvery.value || 1); for (var i = 0; i < n; i += k) { var idx = []; for (var j = i; j < Math.min(n, i + k); j++) idx.push(j); jobs.push([idx, name + '-' + (i + 1) + (k > 1 ? '-' + Math.min(n, i + k) : '') + '.pdf']); } }
    } catch (e) { st.textContent = e.message; return; }
    if (!jobs[0][0].length) { st.textContent = 'No pages in that range.'; return; }
    KP.pdf.busy(go, true); st.textContent = 'Working…';
    jobs.reduce(function (p, j) { return p.then(function () { return part(j[0], j[1]); }); }, Promise.resolve()).then(function () { st.textContent = 'Done: ' + jobs.length + ' file' + (jobs.length > 1 ? 's' : '') + ' downloaded. Your browser may ask to allow several downloads.'; }).catch(function (e) { st.textContent = 'Error: ' + e.message; }).then(function () { KP.pdf.busy(go, false); });
  });
  function vis() { rng.parentNode.style.display = mode.value === 'range' ? '' : 'none'; nEvery.parentNode.style.display = mode.value === 'every' ? '' : 'none'; }
  mode.addEventListener('change', vis);
  root.appendChild(KP.card([KP.drop({ accept: 'application/pdf,.pdf', label: 'Choose a PDF or drop it here', onfiles: function (f) { st.textContent = 'Reading…'; KP.pdf.load(f[0]).then(function (d) { doc = d; name = KP.pdf.base(f[0].name); info.textContent = f[0].name + ' · ' + d.getPageCount() + ' pages'; st.textContent = ''; }).catch(function (e) { st.textContent = 'Could not read this PDF: ' + e.message; }); } }), info,
    KP.field('What to do', mode), KP.field('Pages', rng), KP.field('Pages per file', nEvery), go, st]));
  vis();
});
