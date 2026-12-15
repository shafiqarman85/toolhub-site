KP.mount(function (root) {
  var h = KP.h, files = [], grid = h('div', { class: 'kp-thumbs' }), st = KP.pdf.status();
  var size = KP.select([['fit', 'Page = image size'], ['a4', 'A4'], ['letter', 'US Letter']]), orient = KP.select([['auto', 'Auto orientation'], ['p', 'Portrait'], ['l', 'Landscape']]), margin = KP.select([['0', 'No margin'], ['20', 'Small margin'], ['40', 'Big margin']]);
  function draw() {
    grid.innerHTML = '';
    files.forEach(function (f, i) {
      var u = URL.createObjectURL(f);
      grid.appendChild(h('div', { class: 'kp-thumb' }, [h('img', { src: u, alt: f.name, onload: function () { URL.revokeObjectURL(u); } }), h('div', {}, [
        KP.btn('←', function () { if (i) { files.splice(i - 1, 0, files.splice(i, 1)[0]); draw(); } }, 'ghost'), KP.btn('✕', function () { files.splice(i, 1); draw(); }, 'ghost'), KP.btn('→', function () { if (i < files.length - 1) { files.splice(i + 1, 0, files.splice(i, 1)[0]); draw(); } }, 'ghost')])]));
    });
    go.disabled = !files.length;
  }
  function toJpeg(f) {
    return new Promise(function (res, rej) {
      var img = new Image(), u = URL.createObjectURL(f);
      img.onload = function () { var c = document.createElement('canvas'); c.width = img.naturalWidth; c.height = img.naturalHeight; var x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0); URL.revokeObjectURL(u); c.toBlob(function (b) { b.arrayBuffer().then(function (ab) { res({ bytes: ab, w: c.width, h: c.height }); }); }, 'image/jpeg', 0.92); };
      img.onerror = function () { rej(new Error(f.name + ' is not an image this browser can open')); }; img.src = u;
    });
  }
  var go = KP.btn('Make PDF', function () {
    KP.pdf.busy(go, true); st.textContent = 'Building PDF…';
    PDFLib.PDFDocument.create().then(function (doc) {
      return files.reduce(function (p, f) { return p.then(function () { return toJpeg(f).then(function (im) { return doc.embedJpg(im.bytes).then(function (e) {
        var m = +margin.value, W, H;
        if (size.value === 'fit') { W = im.w + 2 * m; H = im.h + 2 * m; } else { var s = size.value === 'a4' ? [595.28, 841.89] : [612, 792]; var land = orient.value === 'l' || (orient.value === 'auto' && im.w > im.h); W = land ? s[1] : s[0]; H = land ? s[0] : s[1]; }
        var page = doc.addPage([W, H]), sc = Math.min((W - 2 * m) / im.w, (H - 2 * m) / im.h), dw = im.w * sc, dh = im.h * sc;
        page.drawImage(e, { x: (W - dw) / 2, y: (H - dh) / 2, width: dw, height: dh });
      }); }); }); }, Promise.resolve()).then(function () { return KP.pdf.save(doc, 'images.pdf'); }).then(function (n) { st.textContent = 'Done: ' + files.length + ' pages, ' + KP.bytes(n) + '.'; });
    }).catch(function (e) { st.textContent = 'Error: ' + e.message; }).then(function () { KP.pdf.busy(go, false); });
  });
  root.appendChild(KP.card([KP.drop({ accept: 'image/*', multiple: true, label: 'Choose JPG, PNG or WebP images', onfiles: function (f) { files = files.concat(f.filter(function (x) { return /^image\//.test(x.type); })); draw(); } }), grid, KP.row([KP.field('Page size', size), KP.field('Orientation', orient), KP.field('Margin', margin)]), KP.row([go, KP.btn('Clear', function () { files = []; draw(); }, 'ghost')]), st]));
  draw();
});
