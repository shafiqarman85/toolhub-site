KP.mount(function (root) {
  var h = KP.h, ta = h('textarea', { class: 'kp-in kp-ta', rows: 7 }); ta.value = KP.store.get('wheel', 'Aisha\nRahim\nSara\nTom\nNadia\nArif');
  var cv = h('canvas', { width: 420, height: 420, class: 'kp-wheel' }), res = h('div', { class: 'kp-big', text: 'Press Spin!' }), rm = h('input', { type: 'checkbox' });
  var ang = 0, spinning = false, COL = ['#1f9e93', '#d8b16a', '#7fe3d4', '#0c1f22', '#f59e0b', '#6d28d9', '#ea580c', '#2563eb', '#db2777', '#15803d'];
  function names() { return ta.value.split('\n').map(function (s) { return s.trim(); }).filter(Boolean); }
  function draw() {
    var c = cv.getContext('2d'), n = names(), R = 200, cx = 210, cy = 210; c.clearRect(0, 0, 420, 420);
    if (!n.length) return; var seg = Math.PI * 2 / n.length;
    n.forEach(function (name, i) {
      c.beginPath(); c.moveTo(cx, cy); c.arc(cx, cy, R, ang + i * seg, ang + (i + 1) * seg); c.closePath(); c.fillStyle = COL[i % COL.length]; c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 2; c.stroke();
      c.save(); c.translate(cx, cy); c.rotate(ang + (i + .5) * seg); c.textAlign = 'right'; c.fillStyle = (i % COL.length === 1 || i % COL.length === 2 || i % COL.length === 4) ? '#0c1f22' : '#fff'; c.font = 'bold ' + (n.length > 16 ? 12 : 16) + 'px sans-serif'; c.fillText(name.slice(0, 18), R - 14, 6); c.restore();
    });
    c.beginPath(); c.arc(cx, cy, 22, 0, Math.PI * 2); c.fillStyle = '#fff'; c.fill();
    c.beginPath(); c.moveTo(cx + R + 8, cy - 14); c.lineTo(cx + R - 18, cy); c.lineTo(cx + R + 8, cy + 14); c.closePath(); c.fillStyle = '#0c1f22'; c.fill();
  }
  function spin() {
    var n = names(); if (spinning || n.length < 2) return; spinning = true; KP.store.set('wheel', ta.value); res.textContent = '…';
    var r = new Uint32Array(1); crypto.getRandomValues(r);
    var start = ang, total = Math.PI * 2 * (5 + r[0] % 4) + (r[0] / 4294967296) * Math.PI * 2, t0 = performance.now(), D = 4200;
    (function step(t) { var k = Math.min(1, (t - t0) / D), e = 1 - Math.pow(1 - k, 4); ang = start + total * e; draw();
      if (k < 1) requestAnimationFrame(step); else { spinning = false; var seg = Math.PI * 2 / n.length, a = ((-ang) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2), i = Math.floor(a / seg) % n.length; res.textContent = '🎉 ' + n[i];
        if (rm.checked) { n.splice(i, 1); ta.value = n.join('\n'); draw(); } } })(t0);
  }
  ta.addEventListener('input', function () { KP.store.set('wheel', ta.value); draw(); });
  cv.addEventListener('click', spin);
  root.appendChild(KP.card([KP.row([h('div', { class: 'kp-wheel-wrap' }, [cv]), h('div', { style: { flex: '1 1 220px' } }, [KP.field('Names or options (one per line)', ta), h('label', {}, [rm, ' Remove the winner after each spin']), KP.btn('🎡 Spin', spin)])]), res]));
  draw();
});
