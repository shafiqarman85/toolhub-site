KP.mount(function (root) {
  var h = KP.h, S = 1080, img = null, zoom = 1, ox = 0, oy = 0;
  var FR = {
    eid: { n: '🌙 Eid Mubarak', t: 'Eid Mubarak', s: 'ঈদ মোবারক' }, birthday: { n: '🎂 Happy Birthday', t: 'Happy Birthday', s: 'Wishing you a wonderful year' },
    love: { n: '💗 Love / Wedding', t: 'Forever & Always', s: '' }, polaroid: { n: '📷 Polaroid', t: 'Best day ever', s: '' },
    ring: { n: '⭕ Profile ring', t: 'PROUD TO SUPPORT', s: '' }, bd: { n: '🇧🇩 Bangladesh', t: 'Proud Bangladeshi', s: 'আমার সোনার বাংলা' },
    simple: { n: '▫️ Simple border', t: '', s: '' }, newyear: { n: '🎆 New Year', t: 'Happy New Year', s: String(new Date().getMonth() > 9 ? new Date().getFullYear() + 1 : new Date().getFullYear()) }
  };
  var frame = KP.select(Object.keys(FR).map(function (k) { return [k, FR[k].n]; }));
  var t1 = KP.input({}), t2 = KP.input({}), col = KP.input({ type: 'color', value: '#1f9e93' }), zm = KP.input({ type: 'range', min: 100, max: 400, value: 100 });
  var cv = h('canvas', { width: S, height: S, style: { width: '100%', maxWidth: '540px', borderRadius: '14px', boxShadow: '0 10px 30px -14px #000', touchAction: 'none', cursor: 'grab', display: 'block', margin: '0 auto' } }), x = cv.getContext('2d');
  var COL = { eid: '#0f5132', birthday: '#e8467c', love: '#d63384', polaroid: '#ffffff', ring: '#1f9e93', bd: '#006a4e', simple: '#1f9e93', newyear: '#1b1f5e' };
  function setFrame() { var f = FR[frame.value]; t1.value = f.t; t2.value = f.s; col.value = COL[frame.value]; draw(); }
  frame.addEventListener('change', setFrame); [t1, t2, col].forEach(function (i) { i.addEventListener('input', draw); });
  zm.addEventListener('input', function () { zoom = zm.value / 100; draw(); });
  function photo(cx, cy, size, round) {
    x.save(); x.beginPath(); if (round) x.arc(cx, cy, size / 2, 0, 7); else x.rect(cx - size / 2, cy - size / 2, size, size); x.clip();
    if (img) { var sc = Math.max(size / img.width, size / img.height) * zoom, w = img.width * sc, hh = img.height * sc; x.drawImage(img, cx - w / 2 + ox * size, cy - hh / 2 + oy * size, w, hh); }
    else { var g = x.createLinearGradient(0, cy - size / 2, 0, cy + size / 2); g.addColorStop(0, '#dfe9e8'); g.addColorStop(1, '#b9cfcd'); x.fillStyle = g; x.fillRect(cx - size / 2, cy - size / 2, size, size); x.fillStyle = '#5d6f71'; x.font = '600 44px system-ui'; x.textAlign = 'center'; x.fillText('Add your photo', cx, cy); }
    x.restore();
  }
  function text(s, y, size, color, font, stroke) { if (!s) return; x.textAlign = 'center'; x.textBaseline = 'middle'; var fs = size; do { x.font = (font || '800 ') + fs + 'px "Sora Variable","Noto Sans Bengali",system-ui,sans-serif'; fs -= 4; } while (x.measureText(s).width > S - 120 && fs > 20); if (stroke) { x.lineWidth = 8; x.strokeStyle = stroke; x.strokeText(s, S / 2, y); } x.fillStyle = color; x.fillText(s, S / 2, y); }
  function star(cx, cy, r, c) { x.fillStyle = c; x.beginPath(); for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; x.lineTo(cx + rr * Math.cos(a), cy + rr * Math.sin(a)); } x.fill(); }
  function heart(cx, cy, r, c) { x.fillStyle = c; x.beginPath(); x.moveTo(cx, cy + r * 0.9); x.bezierCurveTo(cx - r * 1.6, cy - r * 0.2, cx - r * 0.6, cy - r * 1.3, cx, cy - r * 0.4); x.bezierCurveTo(cx + r * 0.6, cy - r * 1.3, cx + r * 1.6, cy - r * 0.2, cx, cy + r * 0.9); x.fill(); }
  function rnd(i) { var v = Math.sin(i * 999.7) * 10000; return v - Math.floor(v); }
  function arcText(s, r, c) { x.save(); x.translate(S / 2, S / 2); x.font = '800 62px "Sora Variable",system-ui,sans-serif'; x.fillStyle = c; x.textAlign = 'center'; x.textBaseline = 'middle'; var tot = 0, ws = []; for (var i = 0; i < s.length; i++) { var w = x.measureText(s[i]).width + 4; ws.push(w); tot += w; } var ang = Math.PI / 2 + tot / r / 2; for (i = 0; i < s.length; i++) { var a = ang - ws[i] / r / 2; x.save(); x.rotate(a); x.translate(r, 0); x.rotate(-Math.PI / 2); x.fillText(s[i], 0, 0); x.restore(); ang -= ws[i] / r; } x.restore(); }
  function draw() {
    var f = frame.value, c = col.value; x.clearRect(0, 0, S, S); x.textAlign = 'center';
    if (f === 'polaroid') { x.fillStyle = '#ece5d8'; x.fillRect(0, 0, S, S); x.save(); x.translate(S / 2, S / 2); x.rotate(-0.02); x.fillStyle = c; x.shadowColor = '#0006'; x.shadowBlur = 30; x.fillRect(-440, -480, 880, 960); x.restore(); photo(S / 2, 470, 780); text(t1.value, 960, 64, '#222', 'italic 600 '); return; }
    if (f === 'ring') { x.fillStyle = '#fff'; x.fillRect(0, 0, S, S); photo(S / 2, S / 2, S - 40, true); x.lineWidth = 150; x.strokeStyle = c; x.beginPath(); x.arc(S / 2, S / 2, S / 2 - 75, 0.15 * Math.PI, 0.85 * Math.PI); x.stroke(); arcText(t1.value.toUpperCase(), S / 2 - 78, '#fff'); return; }
    x.fillStyle = c; x.fillRect(0, 0, S, S);
    var hasText = t1.value || t2.value, ph = hasText ? 760 : 920, py = hasText ? 60 + ph / 2 : S / 2;
    if (f === 'bd') { x.fillStyle = '#f42a41'; x.beginPath(); x.arc(S / 2, py, ph / 2 + 30, 0, 7); x.fill(); photo(S / 2, py, ph - 20, true); }
    else photo(S / 2, py, ph, f === 'love');
    x.lineWidth = 10; x.strokeStyle = f === 'eid' || f === 'newyear' ? '#d8b16a' : '#fff'; if (f !== 'bd' && f !== 'love') x.strokeRect(S / 2 - ph / 2, py - ph / 2, ph, ph);
    if (f === 'eid') { x.fillStyle = '#d8b16a'; x.beginPath(); x.arc(110, 110, 70, 0, 7); x.fill(); x.fillStyle = c; x.beginPath(); x.arc(140, 92, 62, 0, 7); x.fill(); [[230, 70, 18], [960, 110, 26], [900, 60, 12], [80, 980, 14], [1000, 990, 18]].forEach(function (s) { star(s[0], s[1], s[2], '#f3d58c'); }); for (var i = 0; i < 9; i++) { x.strokeStyle = '#d8b16a'; x.lineWidth = 2; x.beginPath(); x.moveTo(330 + i * 60, 0); x.lineTo(330 + i * 60, 18 + (i % 3) * 14); x.stroke(); star(330 + i * 60, 30 + (i % 3) * 14, 10, '#f3d58c'); } }
    if (f === 'birthday') { for (var k = 0; k < 120; k++) { x.fillStyle = ['#ffd86b', '#7fe3d4', '#fff', '#5b8cff', '#ff9f43'][k % 5]; var cx = rnd(k) * S, cy = rnd(k + 300) * S; if (Math.abs(cx - S / 2) < ph / 2 + 8 && Math.abs(cy - py) < ph / 2 + 8) continue; x.fillRect(cx, cy, 10, 18); } [[70, 160, '#ffd86b'], [1010, 200, '#7fe3d4'], [130, 260, '#5b8cff']].forEach(function (b) { x.fillStyle = b[2]; x.beginPath(); x.ellipse(b[0], b[1], 48, 60, 0, 0, 7); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2; x.beginPath(); x.moveTo(b[0], b[1] + 60); x.quadraticCurveTo(b[0] + 20, b[1] + 120, b[0], b[1] + 180); x.stroke(); }); }
    if (f === 'love') { for (var j = 0; j < 26; j++) { var a = j / 26 * Math.PI * 2; heart(S / 2 + Math.cos(a) * (ph / 2 + 70), py + Math.sin(a) * (ph / 2 + 70), 18 + (j % 3) * 6, j % 2 ? '#fff' : '#ffc2dd'); } }
    if (f === 'newyear') { for (var q = 0; q < 5; q++) { var fx = [120, 960, 70, 1010, 540][q], fy = [140, 120, 620, 600, 40][q], fc = ['#ffd86b', '#7fe3d4', '#ff7b9c', '#a78bfa', '#fff'][q]; x.strokeStyle = fc; x.lineWidth = 4; for (var r = 0; r < 14; r++) { var aa = r / 14 * Math.PI * 2; x.beginPath(); x.moveTo(fx + Math.cos(aa) * 20, fy + Math.sin(aa) * 20); x.lineTo(fx + Math.cos(aa) * 70, fy + Math.sin(aa) * 70); x.stroke(); } } }
    if (hasText) { var light = f === 'polaroid'; text(t1.value, t2.value ? 905 : 960, 84, f === 'eid' || f === 'newyear' ? '#f3d58c' : '#fff', null, light ? null : 'rgba(0,0,0,.18)'); text(t2.value, t1.value ? 1000 : 960, 50, '#fff', '600 '); }
  }
  var drag = null;
  cv.addEventListener('pointerdown', function (e) { if (!img) return; cv.setPointerCapture(e.pointerId); drag = [e.clientX, e.clientY, ox, oy]; cv.style.cursor = 'grabbing'; });
  cv.addEventListener('pointermove', function (e) { if (!drag) return; var r = cv.getBoundingClientRect(); ox = drag[2] + (e.clientX - drag[0]) / r.width * 1.3; oy = drag[3] + (e.clientY - drag[1]) / r.height * 1.3; draw(); });
  cv.addEventListener('pointerup', function () { drag = null; cv.style.cursor = 'grab'; });
  function open(files) { KP.img.load(files[0]).then(function (r) { img = r.img; ox = oy = 0; zoom = 1; zm.value = 100; draw(); }, function (e) { alert(e.message); }); }
  function save(type) { var u = document.createElement('canvas'); u.width = u.height = S; var ux = u.getContext('2d'); ux.fillStyle = '#fff'; ux.fillRect(0, 0, S, S); ux.drawImage(cv, 0, 0); u.toBlob(function (b) { KP.download(b, 'framed-photo-' + frame.value + '.' + (type === 'image/png' ? 'png' : 'jpg')); }, type, 0.92); }
  root.appendChild(KP.drop({ accept: 'image/*', label: 'Choose your photo', onfiles: open }));
  root.appendChild(h('div', { class: 'kp-two', style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: '18px', alignItems: 'start', marginTop: '12px' } }, [
    h('div', {}, [KP.field('Frame', frame), KP.field('Main text', t1), KP.field('Second line', t2), KP.field('Frame colour', col), KP.field('Zoom photo', zm, 'Drag the photo to move it inside the frame.'),
      KP.row([KP.btn('⬇ Download PNG', function () { save('image/png'); }), KP.btn('⬇ JPG', function () { save('image/jpeg'); }, 'ghost')])]),
    cv]));
  setFrame();
});
