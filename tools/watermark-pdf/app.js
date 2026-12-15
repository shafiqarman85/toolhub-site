KP.mount(function (root) {
  var h = KP.h, file = null, info = h('p', { class: 'kp-note' }), st = KP.pdf.status();
  var text = KP.input({ value: 'CONFIDENTIAL' }), size = KP.input({ type: 'number', value: 60, min: 8, max: 200 }), op = KP.input({ type: 'range', min: 0.05, max: 0.8, step: 0.05, value: 0.2 }), col = KP.input({ type: 'color', value: '#c0392b' }), diag = h('input', { type: 'checkbox', checked: true });
  var go = KP.btn('Add watermark & download', function () {
    if (!file) { st.textContent = 'Choose a PDF first.'; return; }
    KP.pdf.busy(go, true);
    var c = col.value, r = parseInt(c.slice(1, 3), 16) / 255, g = parseInt(c.slice(3, 5), 16) / 255, b = parseInt(c.slice(5, 7), 16) / 255;
    KP.pdf.load(file).then(function (doc) { return doc.embedFont(PDFLib.StandardFonts.HelveticaBold).then(function (font) {
      var t = text.value.replace(/[^\x20-\x7E]/g, '') || 'COPY', fs = +size.value || 60;
      doc.getPages().forEach(function (p) {
        var sz = p.getSize(), w = font.widthOfTextAtSize(t, fs), a = diag.checked ? Math.atan2(sz.height, sz.width) : 0;
        p.drawText(t, { x: sz.width / 2 - Math.cos(a) * w / 2 + Math.sin(a) * fs / 3, y: sz.height / 2 - Math.sin(a) * w / 2 - Math.cos(a) * fs / 3, size: fs, font: font, color: PDFLib.rgb(r, g, b), opacity: +op.value, rotate: PDFLib.degrees(a * 180 / Math.PI) });
      });
      return KP.pdf.save(doc, KP.pdf.base(file.name) + '-watermarked.pdf').then(function () { st.textContent = 'Done.' + (t !== text.value ? ' Note: only English letters, numbers and basic symbols can be used in the watermark.' : ''); });
    }); }).catch(function (e) { st.textContent = 'Error: ' + e.message; }).then(function () { KP.pdf.busy(go, false); });
  });
  root.appendChild(KP.card([KP.drop({ accept: 'application/pdf,.pdf', label: 'Choose a PDF or drop it here', onfiles: function (f) { file = f[0]; KP.pdf.load(file).then(function (d) { info.textContent = file.name + ' · ' + d.getPageCount() + ' pages'; }).catch(function (e) { info.textContent = 'Could not read: ' + e.message; }); } }), info,
    KP.field('Watermark text', text), KP.row([KP.field('Size', size), KP.field('Opacity', op), KP.field('Colour', col)]), h('label', {}, [diag, ' Diagonal across the page']), go, st]));
});
