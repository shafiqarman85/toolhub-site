KP.mount(function (root) {
  var h = KP.h, W = 480, H = 600, cv = h('canvas', { width: W, height: H, class: 'kp-gcv' }), c = cv.getContext('2d'), info = h('p', { style: { fontWeight: 700 } });
  var best = KP.store.get('bb:best', 0), st, keys = {}, raf, COLS = ['#f87171', '#fb923c', '#facc15', '#4ade80', '#38bdf8', '#a78bfa'];
  function level(n) { var b = []; for (var r = 0; r < 5 + Math.min(n, 3); r++) for (var k = 0; k < 8; k++) b.push({ x: 12 + k * 57, y: 60 + r * 24, w: 52, h: 18, hp: r < n - 1 ? 2 : 1, c: COLS[r % 6] }); return b; }
  function reset(full) { if (full) st = { score: 0, lives: 3, lv: 1 }; st.px = W / 2 - 45; st.pw = 90; st.bx = W / 2; st.by = H - 60; st.vx = 3 * (Math.random() < .5 ? -1 : 1); st.vy = -4.2 - st.lv * .3; st.stuck = true; if (full || !st.bricks || !st.bricks.length) st.bricks = level(st.lv); st.over = false; }
  function hud() { info.textContent = 'Score ' + st.score + ' · Lives ' + '❤'.repeat(Math.max(0, st.lives)) + ' · Level ' + st.lv + ' · Best ' + best; }
  function step() {
    if (keys.ArrowLeft) st.px -= 7; if (keys.ArrowRight) st.px += 7; st.px = Math.max(0, Math.min(W - st.pw, st.px));
    if (st.stuck) { st.bx = st.px + st.pw / 2; st.by = H - 42; }
    else { st.bx += st.vx; st.by += st.vy;
      if (st.bx < 7 || st.bx > W - 7) st.vx *= -1; if (st.by < 7) st.vy = Math.abs(st.vy);
      if (st.by > H - 40 && st.by < H - 26 && st.bx > st.px - 6 && st.bx < st.px + st.pw + 6 && st.vy > 0) { var t = (st.bx - st.px) / st.pw - .5, sp = Math.hypot(st.vx, st.vy); st.vx = sp * Math.sin(t * 2.2); st.vy = -Math.abs(sp * Math.cos(t * 2.2)); }
      for (var i = 0; i < st.bricks.length; i++) { var b = st.bricks[i]; if (st.bx > b.x - 6 && st.bx < b.x + b.w + 6 && st.by > b.y - 6 && st.by < b.y + b.h + 6) { st.vy *= -1; if (--b.hp <= 0) { st.bricks.splice(i, 1); st.score += 10; } else b.c = '#e5e7eb'; break; } }
      if (!st.bricks.length) { st.lv++; st.score += 100; reset(false); }
      if (st.by > H + 10) { st.lives--; if (st.lives <= 0) { st.over = true; if (st.score > best) { best = st.score; KP.store.set('bb:best', best); } } else reset(false); }
    }
    draw(); hud(); if (!st.over) raf = requestAnimationFrame(step); else { c.fillStyle = 'rgba(0,0,0,.6)'; c.fillRect(0, 0, W, H); c.fillStyle = '#fff'; c.font = 'bold 34px sans-serif'; c.textAlign = 'center'; c.fillText('Game over', W / 2, H / 2); c.font = '18px sans-serif'; c.fillText('Tap or press Space to play again', W / 2, H / 2 + 34); }
  }
  function draw() {
    c.fillStyle = '#071a1c'; c.fillRect(0, 0, W, H);
    st.bricks.forEach(function (b) { var g = c.createLinearGradient(0, b.y, 0, b.y + b.h); g.addColorStop(0, '#fff'); g.addColorStop(.25, b.c); g.addColorStop(1, b.c); c.fillStyle = g; c.beginPath(); c.roundRect(b.x, b.y, b.w, b.h, 5); c.fill(); });
    c.fillStyle = '#7fe3d4'; c.beginPath(); c.roundRect(st.px, H - 30, st.pw, 12, 6); c.fill();
    var g2 = c.createRadialGradient(st.bx - 2, st.by - 2, 1, st.bx, st.by, 8); g2.addColorStop(0, '#fff'); g2.addColorStop(1, '#d8b16a'); c.fillStyle = g2; c.beginPath(); c.arc(st.bx, st.by, 7, 0, 7); c.fill();
    if (st.stuck) { c.fillStyle = '#eaf6f3'; c.font = '16px sans-serif'; c.textAlign = 'center'; c.fillText('Tap or press Space to launch', W / 2, H / 2 + 80); }
  }
  function launch() { if (st.over) { reset(true); cancelAnimationFrame(raf); step(); } else st.stuck = false; }
  document.addEventListener('keydown', function (e) { if (!cv.isConnected) return; keys[e.key] = true; if (e.code === 'Space') { e.preventDefault(); launch(); } if (/Arrow(Left|Right)/.test(e.key)) e.preventDefault(); });
  document.addEventListener('keyup', function (e) { keys[e.key] = false; });
  function move(e) { var r = cv.getBoundingClientRect(), x = ((e.touches ? e.touches[0].clientX : e.clientX) - r.left) * W / r.width; st.px = x - st.pw / 2; }
  cv.addEventListener('mousemove', move); cv.addEventListener('touchmove', function (e) { e.preventDefault(); move(e); }, { passive: false }); cv.addEventListener('click', launch); cv.addEventListener('touchstart', function (e) { move(e); }, { passive: true }); cv.addEventListener('touchend', launch);
  root.appendChild(h('div', { class: 'kp-game-wrap' }, [info, cv, h('p', { class: 'kp-note', text: 'Move with the mouse, your finger or ← → keys.' })]));
  reset(true); step();
});
