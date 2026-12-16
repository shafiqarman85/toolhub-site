KP.mount(function (root) {
  var h = KP.h, C = 10, R = 20, S = 26, cv = h('canvas', { width: C * S, height: R * S, class: 'kp-gcv kp-gcv-tall' }), c = cv.getContext('2d'), nx = h('canvas', { width: 96, height: 96 }), info = h('p', { style: { fontWeight: 700 } });
  var P = { I: [[0, 1], [1, 1], [2, 1], [3, 1]], O: [[1, 0], [2, 0], [1, 1], [2, 1]], T: [[1, 0], [0, 1], [1, 1], [2, 1]], S: [[1, 0], [2, 0], [0, 1], [1, 1]], Z: [[0, 0], [1, 0], [1, 1], [2, 1]], J: [[0, 0], [0, 1], [1, 1], [2, 1]], L: [[2, 0], [0, 1], [1, 1], [2, 1]] };
  var COL = { I: '#22d3ee', O: '#facc15', T: '#a78bfa', S: '#4ade80', Z: '#f87171', J: '#60a5fa', L: '#fb923c' };
  var g, cur, next, score, lines, lvl, over, drop, last, raf, bag = [], best = KP.store.get('bd:best', 0), paused = false;
  function take() { if (!bag.length) bag = Object.keys(P).sort(function () { return Math.random() - .5; }); return bag.pop(); }
  function piece(t) { return { t: t, b: P[t].map(function (p) { return p.slice(); }), x: 3, y: 0 }; }
  function fits(b, x, y) { return b.every(function (p) { var X = p[0] + x, Y = p[1] + y; return X >= 0 && X < C && Y < R && (Y < 0 || !g[Y][X]); }); }
  function rot(p) { if (p.t === 'O') return; var n = p.b.map(function (q) { return [2 - q[1], q[0]]; }); [0, -1, 1, -2, 2].some(function (k) { if (fits(n, p.x + k, p.y)) { p.b = n; p.x += k; return true; } }); }
  function lock() {
    cur.b.forEach(function (p) { var Y = p[1] + cur.y; if (Y < 0) over = true; else g[Y][p[0] + cur.x] = cur.t; });
    var n = 0; for (var y = R - 1; y >= 0; y--) if (g[y].every(Boolean)) { g.splice(y, 1); g.unshift(new Array(C).fill(0)); n++; y++; }
    if (n) { lines += n; score += [0, 100, 300, 500, 800][n] * lvl; lvl = 1 + Math.floor(lines / 10); }
    cur = next; next = piece(take()); if (!fits(cur.b, cur.x, cur.y)) over = true;
    if (over && score > best) { best = score; KP.store.set('bd:best', best); }
  }
  function start() { g = Array.from({ length: R }, function () { return new Array(C).fill(0); }); bag = []; cur = piece(take()); next = piece(take()); score = 0; lines = 0; lvl = 1; over = false; paused = false; last = performance.now(); drop = 0; cancelAnimationFrame(raf); loop(last); }
  function cell(cx, x, y, col, s) { var gg = cx.createLinearGradient(x, y, x + s, y + s); gg.addColorStop(0, '#fff'); gg.addColorStop(.18, col); gg.addColorStop(1, col); cx.fillStyle = gg; cx.fillRect(x + 1, y + 1, s - 2, s - 2); cx.fillStyle = 'rgba(0,0,0,.18)'; cx.fillRect(x + 1, y + s - 5, s - 2, 4); }
  function draw() {
    c.fillStyle = '#071a1c'; c.fillRect(0, 0, C * S, R * S); c.strokeStyle = 'rgba(127,227,212,.06)';
    for (var x = 0; x <= C; x++) { c.beginPath(); c.moveTo(x * S, 0); c.lineTo(x * S, R * S); c.stroke(); }
    g.forEach(function (row, y) { row.forEach(function (t, x) { if (t) cell(c, x * S, y * S, COL[t], S); }); });
    var gy = cur.y; while (fits(cur.b, cur.x, gy + 1)) gy++;
    c.globalAlpha = .22; cur.b.forEach(function (p) { cell(c, (p[0] + cur.x) * S, (p[1] + gy) * S, COL[cur.t], S); }); c.globalAlpha = 1;
    cur.b.forEach(function (p) { if (p[1] + cur.y >= 0) cell(c, (p[0] + cur.x) * S, (p[1] + cur.y) * S, COL[cur.t], S); });
    var nc = nx.getContext('2d'); nc.clearRect(0, 0, 96, 96); next.b.forEach(function (p) { cell(nc, 8 + p[0] * 20, 26 + p[1] * 20, COL[next.t], 20); });
    info.textContent = 'Score ' + score + ' · Lines ' + lines + ' · Level ' + lvl + ' · Best ' + best + (paused ? ' · Paused' : '');
    if (over) { c.fillStyle = 'rgba(0,0,0,.65)'; c.fillRect(0, 0, C * S, R * S); c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = 'bold 28px sans-serif'; c.fillText('Game over', C * S / 2, R * S / 2); c.font = '16px sans-serif'; c.fillText('Press New game', C * S / 2, R * S / 2 + 28); }
  }
  function loop(t) { if (!paused && !over) { drop += t - last; var sp = Math.max(70, 800 - (lvl - 1) * 70); if (drop > sp) { drop = 0; if (fits(cur.b, cur.x, cur.y + 1)) cur.y++; else lock(); } } last = t; draw(); if (!over) raf = requestAnimationFrame(loop); }
  function act(a) { if (over || paused && a !== 'p') return;
    if (a === 'l' && fits(cur.b, cur.x - 1, cur.y)) cur.x--; if (a === 'r' && fits(cur.b, cur.x + 1, cur.y)) cur.x++; if (a === 'd') { if (fits(cur.b, cur.x, cur.y + 1)) { cur.y++; score++; } else lock(); }
    if (a === 'u') rot(cur); if (a === 'h') { while (fits(cur.b, cur.x, cur.y + 1)) { cur.y++; score += 2; } lock(); } if (a === 'p') paused = !paused; draw(); }
  document.addEventListener('keydown', function (e) { if (!cv.isConnected) return; var m = { ArrowLeft: 'l', ArrowRight: 'r', ArrowDown: 'd', ArrowUp: 'u', ' ': 'h', p: 'p', P: 'p' }[e.key]; if (m) { e.preventDefault(); act(m); } });
  var pad = KP.row([['◀', 'l'], ['⟳', 'u'], ['▶', 'r'], ['▼', 'd'], ['⤓', 'h']].map(function (b) { var x = KP.btn(b[0], function () {}, 'ghost'); x.addEventListener('pointerdown', function (e) { e.preventDefault(); act(b[1]); }); return x; }), 'kp-pad');
  var tx, ty; cv.addEventListener('touchstart', function (e) { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
  cv.addEventListener('touchend', function (e) { var dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty; if (Math.abs(dx) < 15 && Math.abs(dy) < 15) act('u'); else if (Math.abs(dx) > Math.abs(dy)) act(dx > 0 ? 'r' : 'l'); else act(dy > 0 ? 'h' : 'u'); });
  root.appendChild(h('div', { class: 'kp-game-wrap' }, [KP.row([KP.btn('New game', start), KP.btn('Pause', function () { act('p'); }, 'ghost')]), info, h('div', { class: 'kp-bd' }, [cv, h('div', {}, [h('small', { text: 'Next' }), nx])]), pad, h('p', { class: 'kp-note', text: '← → move · ↑ rotate · ↓ soft drop · Space hard drop · P pause. On phones: tap to rotate, swipe to move or drop.' })]));
  start();
});
