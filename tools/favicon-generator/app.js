KP.mount(function (root) {
  var h = KP.h, img = null;
  var src = KP.select([['text', 'From text or emoji'], ['image', 'From my image']]);
  var txt = KP.input({ value: 'K', maxlength: 3 }), fg = KP.input({ type: 'color', value: '#ffffff' }), bg = KP.input({ type: 'color', value: '#1f9e93' });
  var shape = KP.select([['round', 'Rounded square'], ['circle', 'Circle'], ['square', 'Square'], ['none', 'Transparent']]);
  var font = KP.select([['bold ', 'Bold sans'], ['bold serif-', 'Bold serif'], ['', 'Regular']]);
  var textBox = KP.row([KP.field('Text (1–3 letters or an emoji)', txt), KP.field('Text colour', fg), KP.field('Font', font)]);
  var drop = KP.drop({ accept: 'image/*', label: 'Choose a square logo (PNG or SVG works best)', onfiles: async function (fs) { try { img = await KP.img.load(fs[0]); } catch (e) { alert(e.message); return; } draw(); } });
  var prev = h('div', { class: 'kp-row', style: { alignItems: 'flex-end', gap: '18px', flexWrap: 'wrap' } }), code = h('textarea', { class: 'kp-in kp-ta', rows: 7, readonly: true });
  var SIZES = [16, 32, 48, 180, 192, 512];
  function render(n) {
    var c = h('canvas'); c.width = c.height = n; var x = c.getContext('2d'), r = shape.value;
    x.save(); x.beginPath();
    if (r === 'circle') x.arc(n / 2, n / 2, n / 2, 0, Math.PI * 2);
    else if (r === 'round') { var k = n * 0.22; x.moveTo(k, 0); x.arcTo(n, 0, n, n, k); x.arcTo(n, n, 0, n, k); x.arcTo(0, n, 0, 0, k); x.arcTo(0, 0, n, 0, k); }
    else x.rect(0, 0, n, n);
    x.closePath(); x.clip();
    if (r !== 'none') { x.fillStyle = bg.value; x.fillRect(0, 0, n, n); }
    if (src.value === 'image' && img) {
      var s = Math.min(img.w, img.h), pad = r === 'none' ? 0 : n * 0.08;
      x.drawImage(img.img, (img.w - s) / 2, (img.h - s) / 2, s, s, pad, pad, n - pad * 2, n - pad * 2);
    } else {
      var t = txt.value || 'K', fam = font.value.indexOf('serif-') >= 0 ? 'Georgia, serif' : 'system-ui, Arial, sans-serif', fs = n * (t.length > 2 ? 0.42 : t.length === 2 ? 0.52 : 0.66);
      x.fillStyle = fg.value; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = (font.value.replace('serif-', '')) + Math.round(fs) + 'px ' + fam;
      x.fillText(t, n / 2, n / 2 + n * 0.04);
    }
    x.restore(); return c;
  }
  function draw() {
    textBox.style.display = src.value === 'text' ? '' : 'none'; drop.style.display = src.value === 'image' ? '' : 'none';
    prev.innerHTML = '';
    SIZES.forEach(function (n) {
      var c = render(n), show = Math.min(n, 96);
      c.style.width = c.style.height = show + 'px'; c.style.imageRendering = n < 48 ? 'pixelated' : 'auto';
      prev.appendChild(h('div', { style: { textAlign: 'center' } }, [c, h('br'), h('small', { text: n + '×' + n }), h('br'), KP.btn('PNG', function () { render(n).toBlob(function (b) { KP.download(b, n === 180 ? 'apple-touch-icon.png' : 'favicon-' + n + 'x' + n + '.png'); }); }, 'ghost')]));
    });
  }
  function pngBytes(n) { return new Promise(function (res) { render(n).toBlob(function (b) { b.arrayBuffer().then(function (a) { res(new Uint8Array(a)); }); }, 'image/png'); }); }
  async function ico() {
    var ns = [16, 32, 48], imgs = await Promise.all(ns.map(pngBytes)), head = 6 + 16 * ns.length, total = head + imgs.reduce(function (s, a) { return s + a.length; }, 0);
    var buf = new ArrayBuffer(total), dv = new DataView(buf), u8 = new Uint8Array(buf), off = head;
    dv.setUint16(0, 0, true); dv.setUint16(2, 1, true); dv.setUint16(4, ns.length, true);
    ns.forEach(function (n, i) { var e = 6 + i * 16; dv.setUint8(e, n); dv.setUint8(e + 1, n); dv.setUint8(e + 2, 0); dv.setUint8(e + 3, 0); dv.setUint16(e + 4, 1, true); dv.setUint16(e + 6, 32, true); dv.setUint32(e + 8, imgs[i].length, true); dv.setUint32(e + 12, off, true); u8.set(imgs[i], off); off += imgs[i].length; });
    KP.download(new Blob([buf], { type: 'image/x-icon' }), 'favicon.ico');
  }
  code.value = '<link rel="icon" href="/favicon.ico" sizes="any">\n<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">\n<link rel="apple-touch-icon" href="/apple-touch-icon.png">\n<link rel="manifest" href="/site.webmanifest">';
  var mani = '{\n  "name": "My Website",\n  "icons": [\n    { "src": "/favicon-192x192.png", "sizes": "192x192", "type": "image/png" },\n    { "src": "/favicon-512x512.png", "sizes": "512x512", "type": "image/png" }\n  ],\n  "display": "standalone"\n}\n';
  [src, txt, fg, bg, shape, font].forEach(function (e) { e.addEventListener('input', draw); e.addEventListener('change', draw); });
  root.appendChild(KP.row([KP.field('Make it', src), KP.field('Background', bg), KP.field('Shape', shape)]));
  root.appendChild(textBox); root.appendChild(drop); root.appendChild(prev);
  root.appendChild(KP.row([KP.btn('⬇ Download favicon.ico (16, 32, 48)', ico), KP.btn('⬇ site.webmanifest', function () { KP.download(mani, 'site.webmanifest', 'application/manifest+json'); }, 'ghost')]));
  root.appendChild(KP.field('Paste this into your page <head>', code));
  root.appendChild(KP.btn('Copy HTML', function (ev) { KP.copy(code.value, ev.target); }, 'ghost'));
  draw();
});
