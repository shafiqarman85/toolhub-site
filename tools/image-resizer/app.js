KP.mount(function (root) {
  var h = KP.h;
  var cur = null, file = null;
  var W = KP.input({ type: 'number', min: 1 }), H = KP.input({ type: 'number', min: 1 }), keep = h('input', { type: 'checkbox', checked: true });
  var pct = KP.select([['', 'Or pick a size…'], ['25', '25%'], ['50', '50%'], ['75', '75%'], ['1080x1080', 'Instagram post 1080×1080'], ['1080x1920', 'Story / Reel 1080×1920'], ['1280x720', 'YouTube thumbnail 1280×720'], ['1200x630', 'Facebook link 1200×630'], ['600x600', 'US passport 600×600']]);
  var fmt = KP.select([['image/jpeg', 'JPG'], ['image/png', 'PNG'], ['image/webp', 'WebP']]);
  var prev = h('div'), info = h('p');
  W.addEventListener('input', function () { if (cur && keep.checked) H.value = Math.round(W.value * cur.h / cur.w); });
  H.addEventListener('input', function () { if (cur && keep.checked) W.value = Math.round(H.value * cur.w / cur.h); });
  pct.addEventListener('change', function () {
    if (!cur || !pct.value) return;
    if (pct.value.indexOf('x') > 0) { var p = pct.value.split('x'); keep.checked = false; W.value = p[0]; H.value = p[1]; }
    else { W.value = Math.round(cur.w * pct.value / 100); H.value = Math.round(cur.h * pct.value / 100); }
  });
  async function go() {
    if (!cur) return;
    var w = KP.num(W.value), hh = KP.num(H.value);
    if (!(w > 0 && hh > 0) || w > 12000 || hh > 12000) { info.textContent = 'Please enter a width and height between 1 and 12000 pixels.'; return; }
    var c = KP.img.draw(cur.img, w, hh, fmt.value === 'image/jpeg' ? '#fff' : null);
    var b = await KP.img.blob(c, fmt.value, 0.92);
    info.textContent = 'New size: ' + c.width + ' × ' + c.height + ' px, ' + KP.bytes(b.size);
    KP.download(b, KP.img.base(file.name) + '-' + c.width + 'x' + c.height + '.' + KP.img.ext(fmt.value));
  }
  root.appendChild(KP.drop({ accept: 'image/*', label: 'Choose an image or drop it here', onfiles: async function (fs) {
    file = fs[0];
    try { cur = await KP.img.load(file); } catch (e) { info.textContent = e.message; return; }
    W.value = cur.w; H.value = cur.h; prev.innerHTML = ''; prev.appendChild(h('img', { src: cur.url, class: 'kp-thumb', alt: 'Preview' }));
    info.textContent = 'Original: ' + cur.w + ' × ' + cur.h + ' px, ' + KP.bytes(file.size);
  } }));
  root.appendChild(prev); root.appendChild(info);
  root.appendChild(KP.row([KP.field('Width (px)', W), KP.field('Height (px)', H), KP.field('Preset', pct), KP.field('Format', fmt)]));
  root.appendChild(h('label', {}, [keep, ' Keep proportions']));
  root.appendChild(h('div', { class: 'kp-out' }, [KP.btn('Resize & download', go)]));
});
