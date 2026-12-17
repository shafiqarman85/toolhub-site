KP.mount(function (root) {
  var h = KP.h, lib = window.pdfjsLib || window['pdfjs-dist/build/pdf'];
  if (!lib || !window.PDFLib) { root.appendChild(h('p', { class: 'kp-err', text: 'The PDF tools could not load. Please check your connection and refresh the page.' })); return; }
  lib.GlobalWorkerOptions.workerSrc = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js';
  var file = null, view = null, pageNo = 1, stamps = [], sig = null, rendering = false;
  // ---- signature pad ----
  var mode = KP.select([['draw', '✍️ Draw'], ['type', '⌨️ Type'], ['upload', '🖼️ Upload image']]);
  var color = KP.select([['#111111', 'Black'], ['#1a3fb0', 'Blue'], ['#b01a1a', 'Red']]), width = KP.select([[2, 'Thin'], [3.5, 'Medium'], [5, 'Thick']]); width.value = 3.5;
  var pad = h('canvas', { width: 700, height: 220, style: { width: '100%', maxWidth: '700px', aspectRatio: '700/220', background: '#fff', border: '2px dashed var(--kp-line)', borderRadius: '12px', touchAction: 'none', cursor: 'crosshair', display: 'block' } });
  var px = pad.getContext('2d'), drawing = false, lastP = null, inked = false;
  var typed = KP.input({ value: '', placeholder: 'Type your name' }), font = KP.select([['"Segoe Script","Brush Script MT","Lucida Handwriting",cursive', 'Handwriting'], ['Georgia,"Times New Roman",serif', 'Classic serif'], ['"Noto Sans Bengali",system-ui,sans-serif', 'Plain (Bangla too)']]);
  var typeBox = h('div', { style: { display: 'none' } }, [KP.row([KP.field('Your name', typed), KP.field('Style', font)])]);
  var upBox = h('div', { style: { display: 'none' } }, [KP.drop({ accept: 'image/*', label: 'Choose a photo of your signature', onfiles: upload })]);
  function clearPad() { px.clearRect(0, 0, pad.width, pad.height); inked = false; sig = null; }
  function pos(e) { var r = pad.getBoundingClientRect(); return [(e.clientX - r.left) * pad.width / r.width, (e.clientY - r.top) * pad.height / r.height]; }
  pad.addEventListener('pointerdown', function (e) { if (mode.value !== 'draw') return; drawing = true; lastP = pos(e); pad.setPointerCapture(e.pointerId); px.beginPath(); px.arc(lastP[0], lastP[1], width.value / 2, 0, 7); px.fillStyle = color.value; px.fill(); inked = true; });
  pad.addEventListener('pointermove', function (e) { if (!drawing) return; var p = pos(e); px.strokeStyle = color.value; px.lineWidth = +width.value; px.lineCap = px.lineJoin = 'round'; px.beginPath(); px.moveTo(lastP[0], lastP[1]); px.lineTo(p[0], p[1]); px.stroke(); lastP = p; });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (ev) { pad.addEventListener(ev, function () { drawing = false; }); });
  function drawTyped() { clearPad(); if (!typed.value.trim()) return; var s = 90; px.fillStyle = color.value; px.textBaseline = 'middle'; do { px.font = 'italic ' + s + 'px ' + font.value; s -= 4; } while (px.measureText(typed.value).width > pad.width - 40 && s > 20); px.fillText(typed.value, 20, pad.height / 2); inked = true; }
  typed.addEventListener('input', drawTyped); font.addEventListener('change', drawTyped);
  color.addEventListener('change', function () { if (mode.value === 'type') drawTyped(); });
  function upload(files) {
    var im = new Image(), u = URL.createObjectURL(files[0]);
    im.onload = function () {
      clearPad(); var r = Math.min(pad.width / im.width, pad.height / im.height); px.drawImage(im, (pad.width - im.width * r) / 2, (pad.height - im.height * r) / 2, im.width * r, im.height * r);
      var d = px.getImageData(0, 0, pad.width, pad.height), a = d.data; // remove a light paper background
      for (var i = 0; i < a.length; i += 4) { var l = (a[i] + a[i + 1] + a[i + 2]) / 3; if (l > 185) a[i + 3] = 0; else if (l > 140) a[i + 3] = Math.round(a[i + 3] * (185 - l) / 45); }
      px.putImageData(d, 0, 0); inked = true; URL.revokeObjectURL(u);
    };
    im.onerror = function () { alert('This image could not be opened. Try a JPG or PNG.'); };
    im.src = u;
  }
  mode.addEventListener('change', function () { typeBox.style.display = mode.value === 'type' ? '' : 'none'; upBox.style.display = mode.value === 'upload' ? '' : 'none'; pad.style.cursor = mode.value === 'draw' ? 'crosshair' : 'default'; clearPad(); if (mode.value === 'type') drawTyped(); });
  function trimmed(canvas) {
    var c = canvas || pad, x = c.getContext('2d'), d = x.getImageData(0, 0, c.width, c.height).data, x0 = c.width, y0 = c.height, x1 = -1, y1 = -1;
    for (var y = 0; y < c.height; y++) for (var xx = 0; xx < c.width; xx++) if (d[(y * c.width + xx) * 4 + 3] > 10) { if (xx < x0) x0 = xx; if (xx > x1) x1 = xx; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    if (x1 < 0) return null;
    var o = document.createElement('canvas'); o.width = x1 - x0 + 9; o.height = y1 - y0 + 9; o.getContext('2d').drawImage(c, x0 - 4, y0 - 4, o.width, o.height, 0, 0, o.width, o.height);
    return o.toDataURL('image/png');
  }
  function textStamp(t) { var c = document.createElement('canvas'); c.width = 900; c.height = 90; var x = c.getContext('2d'); x.font = '56px Arial,"Noto Sans Bengali",sans-serif'; x.fillStyle = color.value; x.textBaseline = 'middle'; x.fillText(t, 6, 45); return trimmed(c); }
  // ---- page preview ----
  var cv = h('canvas', { style: { width: '100%', display: 'block', background: '#fff' } }), stage = h('div', { style: { position: 'relative', maxWidth: '760px', margin: '0 auto', boxShadow: '0 8px 28px -14px #000', userSelect: 'none', touchAction: 'none' } }, [cv]);
  var pageSel = KP.select([['1', 'Page 1']]), status = h('p', { class: 'kp-note', 'aria-live': 'polite' });
  var size = KP.input({ type: 'range', min: 8, max: 60, value: 26 });
  var dateTxt = KP.input({ value: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) });
  var save = KP.btn('⬇ Save signed PDF', saveIt); save.disabled = true;
  pageSel.addEventListener('change', function () { pageNo = +pageSel.value; render(); });
  function render() {
    if (!view || rendering) return; rendering = true;
    view.getPage(pageNo).then(function (pg) {
      var vp = pg.getViewport({ scale: Math.min(2, 1400 / pg.getViewport({ scale: 1 }).width) }); cv.width = vp.width; cv.height = vp.height;
      return pg.render({ canvasContext: cv.getContext('2d'), viewport: vp }).promise;
    }).then(function () { rendering = false; drawStamps(); }, function () { rendering = false; status.textContent = 'This page could not be shown.'; });
  }
  function drawStamps() {
    [].slice.call(stage.querySelectorAll('.kp-stamp')).forEach(function (n) { n.remove(); });
    stamps.forEach(function (s) {
      if (s.page !== pageNo) return;
      var img = h('img', { src: s.src, alt: 'Signature', draggable: 'false', style: { width: '100%', display: 'block', pointerEvents: 'none' } });
      var del = h('button', { type: 'button', text: '✕', 'aria-label': 'Remove', style: { position: 'absolute', top: '-12px', right: '-12px', width: '24px', height: '24px', borderRadius: '50%', border: '0', background: '#c0261b', color: '#fff', cursor: 'pointer', fontSize: '12px' }, onclick: function (e) { e.stopPropagation(); stamps.splice(stamps.indexOf(s), 1); drawStamps(); } });
      var box = h('div', { class: 'kp-stamp', style: { position: 'absolute', left: s.x * 100 + '%', top: s.y * 100 + '%', width: s.w * 100 + '%', outline: '2px dashed var(--kp-acc)', cursor: 'move', touchAction: 'none' } }, [img, del]);
      box.addEventListener('pointerdown', function (e) {
        if (e.target === del) return; e.preventDefault(); box.setPointerCapture(e.pointerId);
        var r = stage.getBoundingClientRect(), sx = e.clientX, sy = e.clientY, ox = s.x, oy = s.y;
        function mv(ev) { s.x = Math.max(0, Math.min(1 - s.w, ox + (ev.clientX - sx) / r.width)); s.y = Math.max(0, Math.min(0.98, oy + (ev.clientY - sy) / r.height)); box.style.left = s.x * 100 + '%'; box.style.top = s.y * 100 + '%'; }
        function up() { box.removeEventListener('pointermove', mv); box.removeEventListener('pointerup', up); }
        box.addEventListener('pointermove', mv); box.addEventListener('pointerup', up);
      });
      stage.appendChild(box);
    });
    save.disabled = !stamps.length;
  }
  function addStamp(src) { if (!view) { status.textContent = 'Open a PDF first.'; return; } if (!src) { status.textContent = 'Draw, type or upload your signature first.'; return; } var w = +size.value / 100, n = stamps.filter(function (s) { return s.page === pageNo; }).length; stamps.push({ page: pageNo, src: src, x: Math.max(0, Math.min(1 - w, 0.62)), y: Math.max(0.05, 0.8 - n * 0.08), w: w }); drawStamps(); status.textContent = 'Drag the signature to the right place. You can add more on other pages.'; }
  size.addEventListener('input', function () { var last = stamps.filter(function (s) { return s.page === pageNo; }).pop(); if (last) { last.w = +size.value / 100; last.x = Math.min(last.x, 1 - last.w); drawStamps(); } });
  function open(files) {
    file = files[0]; stamps = []; status.textContent = 'Opening ' + file.name + '…';
    file.arrayBuffer().then(function (b) { return lib.getDocument({ data: new Uint8Array(b) }).promise; }).then(function (d) {
      view = d; pageNo = 1; pageSel.innerHTML = '';
      for (var i = 1; i <= d.numPages; i++) pageSel.appendChild(h('option', { value: i, text: 'Page ' + i + ' of ' + d.numPages }));
      status.textContent = file.name + ' is open. Make your signature, then press Place signature.'; render();
    }).catch(function () { view = null; status.textContent = 'Sorry, this PDF could not be opened. If it has a password, remove it first.'; });
  }
  function saveIt() {
    if (!file || !stamps.length) return; KP.pdf.busy(save, true); status.textContent = 'Saving…';
    var PL = window.PDFLib;
    Promise.all([file.arrayBuffer().then(function (b) { return PL.PDFDocument.load(b, { ignoreEncryption: true }); })]).then(function (r) {
      var out = r[0];
      return stamps.reduce(function (p, s) {
        return p.then(function () { return view.getPage(s.page); }).then(function (pg) {
          var vp = pg.getViewport({ scale: 1 }), bytes = Uint8Array.from(atob(s.src.split(',')[1]), function (c) { return c.charCodeAt(0); });
          return out.embedPng(bytes).then(function (img) {
            var wpx = s.w * vp.width, hpx = wpx * img.height / img.width, x0 = s.x * vp.width, y0 = s.y * vp.height;
            var a = vp.convertToPdfPoint(x0, y0 + hpx), b = vp.convertToPdfPoint(x0 + wpx, y0);
            out.getPage(s.page - 1).drawImage(img, { x: Math.min(a[0], b[0]), y: Math.min(a[1], b[1]), width: Math.abs(b[0] - a[0]), height: Math.abs(b[1] - a[1]) });
          });
        });
      }, Promise.resolve()).then(function () { return KP.pdf.save(out, KP.pdf.base(file.name) + '-signed.pdf'); });
    }).then(function (n) { status.textContent = 'Saved (' + KP.bytes(n) + '). Your signed PDF is downloading.'; }, function (e) { status.textContent = 'Could not save: ' + (e && e.message || e); }).then(function () { KP.pdf.busy(save, false); });
  }
  root.appendChild(KP.drop({ accept: 'application/pdf,.pdf', label: 'Choose the PDF to sign', onfiles: open }));
  root.appendChild(h('h3', { text: '1. Make your signature' }));
  root.appendChild(KP.row([KP.field('How', mode), KP.field('Ink colour', color), KP.field('Pen', width)]));
  root.appendChild(typeBox); root.appendChild(upBox); root.appendChild(pad);
  root.appendChild(KP.row([KP.btn('Clear', function () { clearPad(); if (mode.value === 'type') typed.value = ''; }, 'ghost')]));
  root.appendChild(h('h3', { text: '2. Place it on the page' }));
  root.appendChild(KP.row([KP.field('Page', pageSel), KP.field('Signature size', size)]));
  root.appendChild(KP.row([KP.btn('✍️ Place signature', function () { addStamp(inked ? trimmed() : null); }), KP.field('Date text', dateTxt), KP.btn('📅 Place date', function () { addStamp(dateTxt.value.trim() ? textStamp(dateTxt.value.trim()) : null); }, 'ghost')]));
  root.appendChild(status); root.appendChild(stage); root.appendChild(KP.row([save]));
  root.appendChild(h('small', { text: 'This adds a picture of your signature to the PDF – an electronic signature, not a certificate-based digital signature. Check whether the person you send it to accepts e-signatures.' }));
});
