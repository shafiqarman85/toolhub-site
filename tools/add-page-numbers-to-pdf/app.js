KP.mount(function (root) {
  var h = KP.h, file = null, info = h('p', { class: 'kp-note' }), st = KP.pdf.status();
  var pos = KP.select([['bc', 'Bottom centre'], ['br', 'Bottom right'], ['bl', 'Bottom left'], ['tc', 'Top centre'], ['tr', 'Top right']]), fmtS = KP.select([['n', '1, 2, 3'], ['p', 'Page 1'], ['of', 'Page 1 of 10'], ['nof', '1 / 10']]);
  var start = KP.input({ type: 'number', value: 1 }), skip = KP.input({ type: 'number', value: 0, min: 0 }), size = KP.input({ type: 'number', value: 11, min: 6, max: 40 });
  var go = KP.btn('Add numbers & download', function () {
    if (!file) { st.textContent = 'Choose a PDF first.'; return; }
    KP.pdf.busy(go, true);
    KP.pdf.load(file).then(function (doc) { return doc.embedFont(PDFLib.StandardFonts.Helvetica).then(function (font) {
      var pages = doc.getPages(), total = pages.length, sk = Math.max(0, +skip.value || 0), s0 = +start.value || 1, fs = +size.value || 11;
      pages.forEach(function (p, i) {
        if (i < sk) return; var n = s0 + i - sk, last = s0 + total - 1 - sk;
        var t = { n: '' + n, p: 'Page ' + n, of: 'Page ' + n + ' of ' + last, nof: n + ' / ' + last }[fmtS.value];
        var sz = p.getSize(), w = font.widthOfTextAtSize(t, fs), m = 28, x = pos.value[1] === 'c' ? (sz.width - w) / 2 : pos.value[1] === 'r' ? sz.width - w - m : m, y = pos.value[0] === 'b' ? m - 8 : sz.height - m;
        p.drawText(t, { x: x, y: y, size: fs, font: font, color: PDFLib.rgb(0.2, 0.2, 0.2) });
      });
      return KP.pdf.save(doc, KP.pdf.base(file.name) + '-numbered.pdf').then(function () { st.textContent = 'Done: numbered ' + (total - sk) + ' pages.'; });
    }); }).catch(function (e) { st.textContent = 'Error: ' + e.message; }).then(function () { KP.pdf.busy(go, false); });
  });
  root.appendChild(KP.card([KP.drop({ accept: 'application/pdf,.pdf', label: 'Choose a PDF or drop it here', onfiles: function (f) { file = f[0]; KP.pdf.load(file).then(function (d) { info.textContent = file.name + ' · ' + d.getPageCount() + ' pages'; }).catch(function (e) { info.textContent = 'Could not read: ' + e.message; }); } }), info,
    KP.row([KP.field('Position', pos), KP.field('Format', fmtS)]), KP.row([KP.field('First number', start), KP.field('Skip first pages (e.g. cover)', skip), KP.field('Font size', size)]), go, st]));
});
