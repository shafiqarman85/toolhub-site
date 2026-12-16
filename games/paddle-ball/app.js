KP.mount(function (root) {
  var h = KP.h, W = 640, H = 400, cv = h('canvas', { width: W, height: H, class: 'kp-gcv kp-gcv-wide' }), c = cv.getContext('2d');
  var mode = KP.select([['cpu', 'vs Computer'], ['2p', '2 players (W/S and ↑/↓)']]), lvl = KP.select([['3.2', 'Easy'], ['4.6', 'Medium'], ['6.4', 'Hard']]); lvl.value = '4.6';
  var s, keys = {}, raf, info = h('p', { style: { fontWeight: 700 } });
  function serve(dir) { s.bx = W / 2; s.by = H / 2; var a = (Math.random() - .5) * .8; s.vx = 5 * dir * Math.cos(a); s.vy = 5 * Math.sin(a); s.wait = 50; }
  function start() { s = { l: H / 2 - 40, r: H / 2 - 40, sl: 0, sr: 0, ph: 80 }; serve(Math.random() < .5 ? 1 : -1); cancelAnimationFrame(raf); loop(); }
  function loop() {
    var sp = 7;
    if (keys.w || keys.W) s.l -= sp; if (keys.s || keys.S) s.l += sp;
    if (mode.value === '2p') { if (keys.ArrowUp) s.r -= sp; if (keys.ArrowDown) s.r += sp; }
    else { var target = s.by - s.ph / 2, m = +lvl.value; s.r += Math.max(-m, Math.min(m, target - s.r)); }
    s.l = Math.max(0, Math.min(H - s.ph, s.l)); s.r = Math.max(0, Math.min(H - s.ph, s.r));
    if (s.wait > 0) s.wait--; else { s.bx += s.vx; s.by += s.vy; }
    if (s.by < 8 || s.by > H - 8) s.vy *= -1;
    function hit(py, x, dir) { if (s.by > py - 6 && s.by < py + s.ph + 6) { var t = (s.by - py) / s.ph - .5, sp2 = Math.min(13, Math.hypot(s.vx, s.vy) * 1.06); s.vx = dir * sp2 * Math.cos(t * 1.6); s.vy = sp2 * Math.sin(t * 1.6); s.bx = x; } }
    if (s.vx < 0 && s.bx < 34 && s.bx > 14) hit(s.l, 34, 1); if (s.vx > 0 && s.bx > W - 34 && s.bx < W - 14) hit(s.r, W - 34, -1);
    if (s.bx < -10) { s.sr++; serve(1); } if (s.bx > W + 10) { s.sl++; serve(-1); }
    c.fillStyle = '#071a1c'; c.fillRect(0, 0, W, H); c.strokeStyle = '#1d4a4e'; c.setLineDash([8, 10]); c.beginPath(); c.moveTo(W / 2, 0); c.lineTo(W / 2, H); c.stroke(); c.setLineDash([]);
    c.fillStyle = '#7fe3d4'; c.fillRect(20, s.l, 12, s.ph); c.fillStyle = '#d8b16a'; c.fillRect(W - 32, s.r, 12, s.ph);
    c.fillStyle = '#fff'; c.beginPath(); c.arc(s.bx, s.by, 8, 0, 7); c.fill(); c.font = 'bold 40px sans-serif'; c.textAlign = 'center'; c.fillStyle = '#eaf6f3'; c.fillText(s.sl, W / 2 - 60, 50); c.fillText(s.sr, W / 2 + 60, 50);
    if (s.sl >= 7 || s.sr >= 7) { info.textContent = (s.sl >= 7 ? 'Left player' : (mode.value === 'cpu' ? 'Computer' : 'Right player')) + ' wins! Press New game.'; return; }
    info.textContent = 'First to 7 wins'; raf = requestAnimationFrame(loop);
  }
  document.addEventListener('keydown', function (e) { if (!cv.isConnected) return; keys[e.key] = true; if (/Arrow(Up|Down)/.test(e.key)) e.preventDefault(); });
  document.addEventListener('keyup', function (e) { keys[e.key] = false; });
  function touch(e) { e.preventDefault(); var r = cv.getBoundingClientRect(); [].forEach.call(e.touches, function (t) { var x = (t.clientX - r.left) / r.width, y = (t.clientY - r.top) * H / r.height - s.ph / 2; if (x < .5) s.l = y; else if (mode.value === '2p') s.r = y; }); }
  cv.addEventListener('touchmove', touch, { passive: false }); cv.addEventListener('touchstart', touch, { passive: false });
  cv.addEventListener('mousemove', function (e) { var r = cv.getBoundingClientRect(); s.l = (e.clientY - r.top) * H / r.height - s.ph / 2; });
  [mode, lvl].forEach(function (x) { x.addEventListener('change', start); });
  root.appendChild(h('div', { class: 'kp-game-wrap' }, [KP.row([mode, lvl, KP.btn('New game', start)]), info, cv, h('p', { class: 'kp-note', text: 'Left paddle: mouse, finger or W/S. Right paddle (2 players): ↑/↓ or the other finger.' })]));
  start();
});
