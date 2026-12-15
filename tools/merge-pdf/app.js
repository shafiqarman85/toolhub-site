KP.mount(function (root) {
  var h = KP.h, files = [], list = h('ol', { class: 'kp-files' }), st = KP.pdf.status();
  function draw() {
    list.innerHTML = '';
    files.forEach(function (f, i) {
      list.appendChild(h('li', {}, [h('span', { text: f.name + ' · ' + KP.bytes(f.size) }), h('span', {}, [
        KP.btn('↑', function () { if (i) { files.splice(i - 1, 0, files.splice(i, 1)[0]); draw(); } }, 'ghost'),
        KP.btn('↓', function () { if (i < files.length - 1) { files.splice(i + 1, 0, files.splice(i, 1)[0]); draw(); } }, 'ghost'),
        KP.btn('✕', function () { files.splice(i, 1); draw(); }, 'ghost')])]));
    });
    go.disabled = files.length < 2; st.textContent = files.length ? files.length + ' files. Put them in order, then merge.' : '';
  }
  var go = KP.btn('Merge & download', function () {
    KP.pdf.busy(go, true); st.textContent = 'Merging…';
    PDFLib.PDFDocument.create().then(function (out) {
      return files.reduce(function (p, f) { return p.then(function () { return KP.pdf.load(f).then(function (d) { return out.copyPages(d, d.getPageIndices()).then(function (pg) { pg.forEach(function (x) { out.addPage(x); }); }); }); }); }, Promise.resolve()).then(function () {
        return KP.pdf.save(out, 'merged.pdf').then(function (n) { st.textContent = 'Done: ' + out.getPageCount() + ' pages, ' + KP.bytes(n) + '.'; });
      });
    }).catch(function (e) { st.textContent = 'Sorry, one file could not be read (' + e.message + '). Password-protected PDFs are not supported.'; }).then(function () { KP.pdf.busy(go, false); });
  });
  root.appendChild(KP.card([KP.drop({ accept: 'application/pdf,.pdf', multiple: true, label: 'Choose PDF files or drop them here', onfiles: function (f) { files = files.concat(f.filter(function (x) { return /pdf$/i.test(x.type) || /\.pdf$/i.test(x.name); })); draw(); } }), list, KP.row([go, KP.btn('Clear', function () { files = []; draw(); }, 'ghost')]), st]));
  draw();
});
