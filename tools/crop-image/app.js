KP.mount(function (root) {
  var h = KP.h, cur = null, file = null, sel = null, drag = null;
  var stage = h('div', { class: 'kp-crop-stage', style: { display: 'none' } }), cv = h('canvas', { class: 'kp-crop-cv' }), box = h('div', { class: 'kp-crop-box' }, [h('span', { class: 'kp-crop-h' })]);
  stage.appendChild(cv); stage.appendChild(box);
  var ratio = KP.select([['0', 'Free'], ['1', 'Square 1:1'], ['1.3333', '4:3'], ['0.75', '3:4'], ['1.7778', '16:9 (YouTube)'], ['0.5625', '9:16 (Story / Reel)'], ['0.8', '4:5 (Instagram portrait)'], ['1.91', '1.91:1 (Facebook link)'], ['0.7778', 'Passport 35×45 mm']]);
  var X = KP.input({ type: 'number', min: 0 }), Y = KP.input({ type: 'number', min: 0 }), W = KP.input({ type: 'number', min: 1 }), H = KP.input({ type: 'number', min: 1 });
  var fmt = KP.select([['image/jpeg', 'JPG'], ['image/png', 'PNG'], ['image/webp', 'WebP']]), info = h('p'), ctrls = h('div', { style: { display: 'none' } });
  var scale = 1;
  function clamp() {
    var r = +ratio.value;
    sel.w = Math.max(Math.min(4, cur.w), Math.min(sel.w, cur.w)); sel.h = Math.max(Math.min(4, cur.h), Math.min(sel.h, cur.h));
    if (r) { if (sel.w / r > cur.h) sel.w = cur.h * r; sel.h = sel.w / r; }
    sel.x = Math.max(0, Math.min(sel.x, cur.w - sel.w)); sel.y = Math.max(0, Math.min(sel.y, cur.h - sel.h));
  }
  function show() {
    clamp();
    box.style.left = sel.x * scale + 'px'; box.style.top = sel.y * scale + 'px'; box.style.width = sel.w * scale + 'px'; box.style.height = sel.h * scale + 'px';
    X.value = Math.round(sel.x); Y.value = Math.round(sel.y); W.value = Math.round(sel.w); H.value = Math.round(sel.h);
    info.textContent = 'Crop area: ' + Math.round(sel.w) + ' × ' + Math.round(sel.h) + ' px (original ' + cur.w + ' × ' + cur.h + ')';
  }
  function layout() {
    if (!cur) return;
    var maxW = Math.min(stage.parentNode ? root.clientWidth - 10 : 800, 860); scale = Math.min(1, maxW / cur.w, 560 / cur.h);
    cv.width = Math.round(cur.w * scale); cv.height = Math.round(cur.h * scale); cv.getContext('2d').drawImage(cur.img, 0, 0, cv.width, cv.height);
    stage.style.width = cv.width + 'px'; stage.style.height = cv.height + 'px'; if (sel) show();
  }
  function reset() { var r = +ratio.value; sel = { x: cur.w * 0.1, y: cur.h * 0.1, w: cur.w * 0.8, h: r ? cur.w * 0.8 / r : cur.h * 0.8 }; if (r && sel.h > cur.h * 0.9) { sel.h = cur.h * 0.8; sel.w = sel.h * r; } show(); }
  function pt(ev) { var b = stage.getBoundingClientRect(); return { x: (ev.clientX - b.left) / scale, y: (ev.clientY - b.top) / scale }; }
  stage.addEventListener('pointerdown', function (ev) {
    ev.preventDefault(); stage.setPointerCapture(ev.pointerId); var p = pt(ev);
    if (ev.target.classList.contains('kp-crop-h')) drag = { m: 'size', p: p, s: Object.assign({}, sel) };
    else if (p.x > sel.x && p.x < sel.x + sel.w && p.y > sel.y && p.y < sel.y + sel.h) drag = { m: 'move', p: p, s: Object.assign({}, sel) };
    else { drag = { m: 'new', p: p }; sel = { x: p.x, y: p.y, w: 4, h: 4 }; show(); }
  });
  stage.addEventListener('pointermove', function (ev) {
    if (!drag) return; var p = pt(ev), dx = p.x - drag.p.x, dy = p.y - drag.p.y, r = +ratio.value;
    if (drag.m === 'move') { sel.x = drag.s.x + dx; sel.y = drag.s.y + dy; }
    else if (drag.m === 'size') { sel.w = drag.s.w + dx; sel.h = r ? sel.w / r : drag.s.h + dy; }
    else { sel.x = Math.min(p.x, drag.p.x); sel.y = Math.min(p.y, drag.p.y); sel.w = Math.abs(dx); sel.h = r ? sel.w / r : Math.abs(dy); }
    show();
  });
  stage.addEventListener('pointerup', function () { drag = null; });
  [X, Y, W, H].forEach(function (i) { i.addEventListener('change', function () { sel = { x: KP.num(X.value) || 0, y: KP.num(Y.value) || 0, w: KP.num(W.value) || 1, h: KP.num(H.value) || 1 }; if (i === H && +ratio.value) sel.w = sel.h * +ratio.value; show(); }); });
  ratio.addEventListener('change', function () { if (cur) reset(); });
  async function go() {
    if (!cur) return;
    var c = h('canvas'); c.width = Math.round(sel.w); c.height = Math.round(sel.h);
    var x = c.getContext('2d'); if (fmt.value === 'image/jpeg') { x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); }
    x.drawImage(cur.img, sel.x, sel.y, sel.w, sel.h, 0, 0, c.width, c.height);
    var b = await KP.img.blob(c, fmt.value, 0.92);
    KP.download(b, KP.img.base(file.name) + '-cropped.' + KP.img.ext(fmt.value));
  }
  root.appendChild(KP.drop({ accept: 'image/*', label: 'Choose an image or drop it here', onfiles: async function (fs) {
    file = fs[0];
    try { cur = await KP.img.load(file); } catch (e) { info.textContent = e.message; return; }
    sel = null; stage.style.display = ''; ctrls.style.display = ''; layout(); reset();
    if (/png/.test(file.type)) fmt.value = 'image/png';
  } }));
  ctrls.appendChild(KP.row([KP.field('Aspect ratio', ratio), KP.field('Save as', fmt)]));
  ctrls.appendChild(KP.row([KP.field('X (left)', X), KP.field('Y (top)', Y), KP.field('Width', W), KP.field('Height', H)]));
  ctrls.appendChild(KP.row([KP.btn('✂ Crop & download', go), KP.btn('Reset area', function () { reset(); }, 'ghost')]));
  root.appendChild(info); root.appendChild(h('div', { class: 'kp-crop-wrap' }, [stage])); root.appendChild(ctrls);
  root.appendChild(h('p', { class: 'kp-note', text: 'Drag on the picture to draw a crop area, drag inside it to move it, and drag the corner to resize.' }));
  window.addEventListener('resize', layout);
});
