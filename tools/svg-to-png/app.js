KP.mount(function (root) {
  var h = KP.h, svgText = '', natW = 0, natH = 0, name = 'image';
  var ta = h('textarea', { class: 'kp-in kp-ta', rows: 6, spellcheck: 'false', placeholder: '…or paste SVG code here (<svg …>…</svg>)', style: { fontFamily: 'ui-monospace,Menlo,Consolas,monospace' } });
  var W = KP.input({ type: 'number', min: 1, max: 8000 }), H = KP.input({ type: 'number', min: 1, max: 8000 }), lock = h('input', { type: 'checkbox', checked: true });
  var scale = KP.select([['1', '1×'], ['2', '2×'], ['3', '3×'], ['4', '4×'], ['custom', 'Custom size']]); scale.value = '2';
  var fmt = KP.select([['image/png', 'PNG (transparent)'], ['image/jpeg', 'JPG'], ['image/webp', 'WebP']]), bg = KP.input({ type: 'color', value: '#ffffff' }), bgOn = h('input', { type: 'checkbox' });
  var prev = h('div', { class: 'kp-box', style: { textAlign: 'center', background: 'repeating-conic-gradient(#eee 0 25%,#fff 0 50%) 0 0/16px 16px' } }), info = h('p', { class: 'kp-note' }), work = h('div', { style: { display: 'none' } });
  function parse(t) {
    var doc = new DOMParser().parseFromString(t, 'image/svg+xml'), s = doc.documentElement;
    if (!s || s.nodeName.toLowerCase() !== 'svg' || doc.getElementsByTagName('parsererror').length) throw new Error('This does not look like valid SVG code.');
    if (!s.getAttribute('xmlns')) s.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    [].slice.call(s.querySelectorAll('script,foreignObject')).forEach(function (x) { x.remove(); });
    var vb = (s.getAttribute('viewBox') || '').split(/[\s,]+/).map(Number), w = parseFloat(s.getAttribute('width')), hh = parseFloat(s.getAttribute('height'));
    if (/%$/.test(s.getAttribute('width') || '')) w = NaN; if (/%$/.test(s.getAttribute('height') || '')) hh = NaN;
    if (!(w > 0) || !(hh > 0)) { if (vb.length === 4 && vb[2] > 0) { w = w > 0 ? w : (hh > 0 ? hh * vb[2] / vb[3] : vb[2]); hh = hh > 0 ? hh : w * vb[3] / vb[2]; } else { w = w > 0 ? w : 300; hh = hh > 0 ? hh : 150; } }
    if (vb.length !== 4) s.setAttribute('viewBox', '0 0 ' + w + ' ' + hh);
    return { text: new XMLSerializer().serializeToString(s), w: w, h: hh };
  }
  function load(t, n) {
    try { var p = parse(t); } catch (e) { info.textContent = e.message; work.style.display = 'none'; return; }
    svgText = p.text; natW = p.w; natH = p.h; name = n || 'image'; work.style.display = '';
    prev.innerHTML = ''; var im = new Image(); im.src = url(natW, natH); im.style.maxWidth = '100%'; im.style.maxHeight = '320px'; im.alt = 'SVG preview'; prev.appendChild(im);
    sizes();
  }
  function url(w, hh) {
    var s = svgText.replace(/<svg\b([^>]*)>/i, function (m, a) { a = a.replace(/\s(width|height)="[^"]*"/gi, ''); return '<svg' + a + ' width="' + w + '" height="' + hh + '" preserveAspectRatio="xMidYMid meet">'; });
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);
  }
  function sizes() {
    if (scale.value !== 'custom') { var k = +scale.value; W.value = Math.round(natW * k); H.value = Math.round(natH * k); }
    info.textContent = 'Original size: ' + Math.round(natW) + ' × ' + Math.round(natH) + ' px. Output: ' + W.value + ' × ' + H.value + ' px.';
  }
  W.addEventListener('input', function () { scale.value = 'custom'; if (lock.checked && natW) H.value = Math.round(W.value * natH / natW); sizes(); });
  H.addEventListener('input', function () { scale.value = 'custom'; if (lock.checked && natH) W.value = Math.round(H.value * natW / natH); sizes(); });
  scale.addEventListener('change', sizes);
  fmt.addEventListener('change', function () { if (fmt.value === 'image/jpeg') bgOn.checked = true; });
  ta.addEventListener('input', function () { if (/<svg[\s\S]*<\/svg>/i.test(ta.value)) load(ta.value, 'pasted'); });
  function convert() {
    var w = Math.max(1, Math.min(8000, +W.value || 1)), hh = Math.max(1, Math.min(8000, +H.value || 1)), im = new Image();
    im.onload = function () {
      var c = h('canvas', { width: w, height: hh }), x = c.getContext('2d');
      if (bgOn.checked || fmt.value === 'image/jpeg') { x.fillStyle = bg.value; x.fillRect(0, 0, w, hh); }
      x.drawImage(im, 0, 0, w, hh);
      c.toBlob(function (b) { if (!b) { alert('Sorry, the browser could not make the image. Try a smaller size.'); return; } KP.download(b, name.replace(/\.svg$/i, '') + '-' + w + 'x' + hh + '.' + KP.img.ext(fmt.value)); }, fmt.value, 0.92);
    };
    im.onerror = function () { alert('This SVG could not be drawn. It may use external images or fonts that the browser blocks.'); };
    im.src = url(w, hh);
  }
  root.appendChild(KP.drop({ accept: '.svg,image/svg+xml', label: 'Choose an SVG file or drop it here', onfiles: function (f) { f[0].text().then(function (t) { ta.value = ''; load(t, f[0].name); }); } }));
  root.appendChild(ta); root.appendChild(info);
  work.appendChild(prev);
  work.appendChild(KP.row([KP.field('Scale', scale), KP.field('Width (px)', W), KP.field('Height (px)', H), h('label', { style: { display: 'flex', gap: '6px', alignItems: 'center', paddingBottom: '12px' } }, [lock, 'Keep ratio'])]));
  work.appendChild(KP.row([KP.field('Format', fmt), KP.field('Background colour', bg), h('label', { style: { display: 'flex', gap: '6px', alignItems: 'center', paddingBottom: '12px' } }, [bgOn, 'Fill background'])]));
  work.appendChild(KP.row([KP.btn('⬇ Convert & download', convert)]));
  root.appendChild(work);
  root.appendChild(h('p', { class: 'kp-note', text: 'Your SVG is drawn on a canvas inside your browser and is never uploaded. Scripts inside the SVG are removed. SVGs that load outside images or web fonts may not draw those parts.' }));
  load('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#25b3a7"/><stop offset="1" stop-color="#e6c483"/></linearGradient></defs><circle cx="60" cy="60" r="54" fill="url(#g)"/><circle cx="44" cy="44" r="14" fill="#fff" opacity=".6"/></svg>', 'example');
});
