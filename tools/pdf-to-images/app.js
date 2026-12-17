KP.mount(function (root) {
  var h = KP.h, lib = window.pdfjsLib || window['pdfjs-dist/build/pdf'];
  if (!lib) { root.appendChild(h('p', { class: 'kp-err', text: 'The PDF reader could not load. Please check your connection and refresh the page.' })); return; }
  lib.GlobalWorkerOptions.workerSrc = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js';
  var doc = null, name = 'document', pages = [];
  var fmt = KP.select([['image/jpeg', 'JPG'], ['image/png', 'PNG'], ['image/webp', 'WebP']]);
  var dpi = KP.select([[72, 'Screen – 72 DPI (small)'], [150, 'Standard – 150 DPI'], [200, 'Sharp – 200 DPI'], [300, 'Print – 300 DPI (large)']]); dpi.value = 150;
  var q = KP.input({ type: 'range', min: 50, max: 100, value: 88 }), qv = h('span', { text: '88%' });
  var range = KP.input({ placeholder: 'All pages, or e.g. 1-3, 5' });
  var status = h('p', { class: 'kp-note', 'aria-live': 'polite' }), grid = h('div', { class: 'kp-thumbs', style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(150px,1fr))', gap: '12px' } });
  var go = KP.btn('Convert to images', convert), all = KP.btn('⬇ Download all', downloadAll, 'ghost'); all.disabled = true; go.disabled = true;
  q.addEventListener('input', function () { qv.textContent = q.value + '%'; });
  function ext() { return { 'image/png': 'png', 'image/webp': 'webp' }[fmt.value] || 'jpg'; }
  function parse(n) {
    var t = range.value.trim(), out = [], seen = {};
    if (!t) { for (var i = 1; i <= n; i++) out.push(i); return out; }
    t.split(/[,;\s]+/).forEach(function (p) {
      if (!p) return; var m = p.match(/^(\d*)-(\d*)$/), a, b;
      if (m) { a = m[1] ? +m[1] : 1; b = m[2] ? +m[2] : n; } else if (/^\d+$/.test(p)) a = b = +p; else throw new Error('Cannot read "' + p + '". Use numbers like 1-3, 5');
      if (a > b) { var x = a; a = b; b = x; }
      for (var k = Math.max(1, a); k <= Math.min(n, b); k++) if (!seen[k]) { seen[k] = 1; out.push(k); }
    });
    return out;
  }
  function open(files) {
    var f = files[0]; name = f.name.replace(/\.pdf$/i, '') || 'document';
    status.textContent = 'Opening ' + f.name + '…'; grid.innerHTML = ''; pages = []; all.disabled = true;
    f.arrayBuffer().then(function (buf) { return lib.getDocument({ data: new Uint8Array(buf) }).promise; }).then(function (d) {
      doc = d; go.disabled = false; status.textContent = f.name + ' – ' + d.numPages + ' page' + (d.numPages > 1 ? 's' : '') + '. Choose the options and press Convert.';
    }).catch(function (e) { doc = null; go.disabled = true; status.textContent = /password/i.test(e && e.name + e.message) ? 'This PDF is protected with a password. Remove the password first, then try again.' : 'Sorry, this file could not be opened as a PDF.'; });
  }
  function convert() {
    if (!doc) return;
    var list; try { list = parse(doc.numPages); } catch (e) { status.textContent = e.message; return; }
    if (!list.length) { status.textContent = 'No pages in that range.'; return; }
    grid.innerHTML = ''; pages = []; go.disabled = true; all.disabled = true;
    var scale = (+dpi.value) / 72, type = fmt.value, i = 0;
    (function next() {
      if (i >= list.length) { go.disabled = false; all.disabled = false; status.textContent = 'Done – ' + pages.length + ' image' + (pages.length > 1 ? 's' : '') + ' ready. Tap an image to save it.'; return; }
      var n = list[i++]; status.textContent = 'Rendering page ' + n + ' (' + i + ' of ' + list.length + ')…';
      doc.getPage(n).then(function (pg) {
        var vp = pg.getViewport({ scale: scale }), c = document.createElement('canvas');
        var lim = 8000 / Math.max(vp.width, vp.height); if (lim < 1) vp = pg.getViewport({ scale: scale * lim });
        c.width = Math.floor(vp.width); c.height = Math.floor(vp.height);
        var x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height);
        return pg.render({ canvasContext: x, viewport: vp }).promise.then(function () {
          return new Promise(function (res) { c.toBlob(res, type, +q.value / 100); });
        }).then(function (blob) {
          var fn = name + '-page-' + n + '.' + ext(), url = URL.createObjectURL(blob);
          pages.push({ blob: blob, name: fn });
          grid.appendChild(h('figure', { style: { margin: 0, textAlign: 'center' } }, [
            h('img', { src: url, alt: 'Page ' + n, style: { width: '100%', border: '1px solid var(--kp-line)', borderRadius: '8px', cursor: 'pointer', background: '#fff' }, onclick: function () { KP.download(blob, fn); } }),
            h('figcaption', { class: 'kp-note', text: 'Page ' + n + ' · ' + c.width + '×' + c.height + ' · ' + KP.bytes(blob.size) })
          ]));
          c.width = c.height = 0; next();
        });
      }).catch(function () { status.textContent = 'Page ' + n + ' could not be drawn.'; go.disabled = false; });
    })();
  }
  function downloadAll() { pages.forEach(function (p, k) { setTimeout(function () { KP.download(p.blob, p.name); }, k * 350); }); }
  root.appendChild(KP.drop({ accept: 'application/pdf,.pdf', label: 'Choose a PDF or drop it here', onfiles: open }));
  root.appendChild(h('div', { class: 'kp-grid', style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', gap: '12px', marginTop: '12px' } }, [
    KP.field('Image format', fmt), KP.field('Quality (DPI)', dpi), KP.field('Pages', range), KP.field('JPG/WebP quality', h('div', {}, [q, qv]))]));
  root.appendChild(KP.row([go, all])); root.appendChild(status); root.appendChild(grid);
  root.appendChild(h('small', { text: 'Your browser may ask once to allow several downloads when you press Download all.' }));
});
