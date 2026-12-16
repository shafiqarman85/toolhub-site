KP.mount(function (root) {
  var h = KP.h, W = 400, H = 600, cv = h('canvas', { width: W, height: H, class: 'kp-gcv' }), c = cv.getContext('2d'), info = h('p', { style: { fontWeight: 700 } });
  var s, raf, best = KP.store.get('bird:best', 0);
  function reset() { s = { y: H / 2, v: 0, pipes: [], t: 0, score: 0, state: 'ready' }; }
  function flap() { if (s.state === 'over') { if (s.t > 30) { reset(); } return; } if (s.state === 'ready') s.state = 'play'; s.v = -7.6; }
  function loop() {
    s.t++;
    if (s.state === 'play') {
      s.v += .42; s.y += s.v;
      if (s.t % 90 === 0) { var gap = Math.max(130, 175 - s.score * 2), top = 70 + Math.random() * (H - 220 - gap); s.pipes.push({ x: W, top: top, gap: gap, done: false }); }
      s.pipes.forEach(function (p) { p.x -= 2.6 + Math.min(1.6, s.score * .04); if (!p.done && p.x + 60 < 90) { p.done = true; s.score++; } if (90 + 15 > p.x && 90 - 15 < p.x + 60 && (s.y - 13 < p.top || s.y + 13 > p.top + p.gap)) die(); });
      s.pipes = s.pipes.filter(function (p) { return p.x > -70; });
      if (s.y > H - 60 || s.y < 0) die();
    } else if (s.state === 'ready') s.y = H / 2 + Math.sin(s.t / 12) * 8;
    draw(); raf = requestAnimationFrame(loop);
  }
  function die() { if (s.state === 'over') return; s.state = 'over'; s.t = 0; if (s.score > best) { best = s.score; KP.store.set('bird:best', best); } }
  function draw() {
    var sky = c.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#0c3b42'); sky.addColorStop(1, '#1f9e93'); c.fillStyle = sky; c.fillRect(0, 0, W, H);
    s.pipes.forEach(function (p) { var gg = c.createLinearGradient(p.x, 0, p.x + 60, 0); gg.addColorStop(0, '#d8b16a'); gg.addColorStop(.5, '#f5e2b8'); gg.addColorStop(1, '#a57f3d'); c.fillStyle = gg; c.fillRect(p.x, 0, 60, p.top); c.fillRect(p.x, p.top + p.gap, 60, H - p.top - p.gap - 60); c.fillRect(p.x - 5, p.top - 18, 70, 18); c.fillRect(p.x - 5, p.top + p.gap, 70, 18); });
    c.fillStyle = '#0b2b2f'; c.fillRect(0, H - 60, W, 60); c.fillStyle = '#7fe3d4'; c.fillRect(0, H - 60, W, 4);
    c.save(); c.translate(90, s.y); c.rotate(Math.max(-.5, Math.min(1.1, s.v / 10)));
    var b = c.createRadialGradient(-5, -6, 2, 0, 0, 16); b.addColorStop(0, '#ffffff'); b.addColorStop(.6, '#f5f0e7'); b.addColorStop(1, '#b9c9c5'); c.fillStyle = b; c.beginPath(); c.arc(0, 0, 15, 0, 7); c.fill();
    c.fillStyle = '#fb923c'; c.beginPath(); c.moveTo(13, -2); c.lineTo(23, 3); c.lineTo(13, 7); c.fill(); c.fillStyle = '#0c1f22'; c.beginPath(); c.arc(6, -5, 2.6, 0, 7); c.fill();
    c.fillStyle = '#d8b16a'; c.beginPath(); c.ellipse(-4, 4, 9, 5 + Math.sin(s.t / 3) * 3, -.4, 0, 7); c.fill(); c.restore();
    c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = 'bold 44px sans-serif'; c.fillText(s.score, W / 2, 80);
    if (s.state === 'ready') { c.font = '20px sans-serif'; c.fillText('Tap, click or press Space to fly', W / 2, H / 2 + 70); }
    if (s.state === 'over') { c.fillStyle = 'rgba(0,0,0,.5)'; c.fillRect(0, 0, W, H); c.fillStyle = '#fff'; c.font = 'bold 34px sans-serif'; c.fillText('Game over', W / 2, H / 2 - 20); c.font = '20px sans-serif'; c.fillText('Score ' + s.score + ' · Best ' + best, W / 2, H / 2 + 16); c.fillText('Tap to try again', W / 2, H / 2 + 48); }
    info.textContent = 'Best: ' + best;
  }
  cv.addEventListener('pointerdown', function (e) { e.preventDefault(); flap(); });
  document.addEventListener('keydown', function (e) { if (cv.isConnected && (e.code === 'Space' || e.key === 'ArrowUp')) { e.preventDefault(); flap(); } });
  root.appendChild(h('div', { class: 'kp-game-wrap' }, [info, cv]));
  reset(); loop();
});
