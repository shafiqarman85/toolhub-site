KP.mount(function (root) {
  var h = KP.h, N = 4, grid, score, best = KP.store.get('2048-best', 0), over;
  var sEl = h('span'), bEl = h('span'), board = h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gridTemplateRows: 'repeat(4,1fr)', gap: '8px', background: '#cdc1b4', padding: '8px', borderRadius: '12px', width: 'min(92vw,380px)', aspectRatio: '1', touchAction: 'none' } });
  var msg = h('p', { style: { fontWeight: 700, minHeight: '1.4em' } });
  var COL = { 0: '#eee4da59', 2: '#eee4da', 4: '#ede0c8', 8: '#f2b179', 16: '#f59563', 32: '#f67c5f', 64: '#f65e3b', 128: '#edcf72', 256: '#edcc61', 512: '#edc850', 1024: '#edc53f', 2048: '#edc22e' };
  function empty() { var e = []; for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) if (!grid[r][c]) e.push([r, c]); return e; }
  function add() { var e = empty(); if (!e.length) return; var p = e[Math.floor(Math.random() * e.length)]; grid[p[0]][p[1]] = Math.random() < 0.9 ? 2 : 4; }
  function start() { grid = [0, 0, 0, 0].map(function () { return [0, 0, 0, 0]; }); score = 0; over = false; msg.textContent = ''; add(); add(); draw(); }
  function draw() {
    board.innerHTML = '';
    grid.forEach(function (row) { row.forEach(function (v) {
      board.appendChild(h('div', { style: { background: COL[v] || '#3c3a32', color: v > 4 ? '#fff' : '#776e65', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: v >= 1024 ? '1.4rem' : v >= 128 ? '1.8rem' : '2.1rem' }, text: v || '' }));
    }); });
    if (score > best) { best = score; KP.store.set('2048-best', best); }
    sEl.textContent = 'Score: ' + score; bEl.textContent = 'Best: ' + best;
  }
  function slide(row) {
    var a = row.filter(Boolean), out = [];
    for (var i = 0; i < a.length; i++) { if (a[i] === a[i + 1]) { out.push(a[i] * 2); score += a[i] * 2; if (a[i] * 2 === 2048) msg.textContent = '🎉 You made 2048! Keep going for a higher score.'; i++; } else out.push(a[i]); }
    while (out.length < N) out.push(0); return out;
  }
  function move(dir) {
    if (over) return;
    var before = JSON.stringify(grid);
    for (var i = 0; i < N; i++) {
      var line = [];
      for (var j = 0; j < N; j++) line.push(dir === 'L' || dir === 'R' ? grid[i][j] : grid[j][i]);
      if (dir === 'R' || dir === 'D') line.reverse();
      line = slide(line);
      if (dir === 'R' || dir === 'D') line.reverse();
      for (j = 0; j < N; j++) { if (dir === 'L' || dir === 'R') grid[i][j] = line[j]; else grid[j][i] = line[j]; }
    }
    if (JSON.stringify(grid) !== before) { add(); draw(); if (!canMove()) { over = true; msg.textContent = 'Game over! Score ' + score + '. Press New game to try again.'; } }
  }
  function canMove() { if (empty().length) return true; for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) { if (c < N - 1 && grid[r][c] === grid[r][c + 1]) return true; if (r < N - 1 && grid[r][c] === grid[r + 1][c]) return true; } return false; }
  document.addEventListener('keydown', function (e) {
    var k = { ArrowLeft: 'L', ArrowRight: 'R', ArrowUp: 'U', ArrowDown: 'D', a: 'L', d: 'R', w: 'U', s: 'D' }[e.key];
    if (k && root.isConnected) { e.preventDefault(); move(k); }
  });
  var sx, sy;
  board.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  board.addEventListener('touchend', function (e) {
    var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 25) return;
    move(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'R' : 'L') : (dy > 0 ? 'D' : 'U'));
  });
  root.appendChild(h('div', { class: 'kp-game-wrap' }, [h('div', { class: 'kp-score' }, [sEl, bEl]), board, msg, KP.btn('New game', start), h('small', { text: 'Use arrow keys or swipe on your phone.' })]));
  start();
});
