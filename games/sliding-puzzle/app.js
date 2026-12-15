KP.mount(function (root) {
  var h = KP.h, N = 4, tiles, moves, t0, timer, won;
  var size = KP.select([[3, '3 × 3 (easy)'], [4, '4 × 4 (classic 15 puzzle)'], [5, '5 × 5 (hard)']]); size.value = 4;
  var grid = h('div', { class: 'kp-slide' }), info = h('p', { style: { fontWeight: 700 } });
  function solvable(a) { var inv = 0, f = a.filter(function (x) { return x; }); for (var i = 0; i < f.length; i++) for (var j = i + 1; j < f.length; j++) if (f[i] > f[j]) inv++; if (N % 2) return inv % 2 === 0; var row = N - Math.floor(a.indexOf(0) / N); return (inv + row) % 2 === 1; }
  function start() {
    N = +size.value; do { tiles = Array.from({ length: N * N }, function (_, i) { return (i + 1) % (N * N); }); for (var i = tiles.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = tiles[i]; tiles[i] = tiles[j]; tiles[j] = t; } } while (!solvable(tiles) || done());
    moves = 0; won = false; clearInterval(timer); t0 = Date.now(); timer = setInterval(stat, 1000); draw(); stat();
  }
  function done() { for (var i = 0; i < tiles.length - 1; i++) if (tiles[i] !== i + 1) return false; return true; }
  function stat() { var s = Math.floor((Date.now() - t0) / 1000); info.textContent = (won ? '🎉 Solved! ' : '') + moves + ' moves · ' + Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0') + (KP.store.get('slide:' + N) ? '  · best ' + KP.store.get('slide:' + N) + ' moves' : ''); }
  function move(i) {
    if (won) return; var z = tiles.indexOf(0), zr = Math.floor(z / N), zc = z % N, r = Math.floor(i / N), c = i % N;
    if (r !== zr && c !== zc) return;
    var step = r === zr ? (c < zc ? -1 : 1) : (r < zr ? -N : N);
    while (z !== i) { tiles[z] = tiles[z + step]; z += step; moves++; } tiles[i] = 0;
    if (done()) { won = true; clearInterval(timer); var b = KP.store.get('slide:' + N, 0); if (!b || moves < b) KP.store.set('slide:' + N, moves); }
    draw(); stat();
  }
  function draw() { grid.style.gridTemplateColumns = 'repeat(' + N + ',1fr)'; grid.innerHTML = ''; tiles.forEach(function (v, i) { grid.appendChild(h('button', { type: 'button', class: 'kp-slide-t' + (v ? '' : ' empty') + (v === i + 1 ? ' ok' : ''), text: v || '', onclick: function () { move(i); } })); }); }
  document.addEventListener('keydown', function (e) { if (!grid.isConnected || !/^Arrow/.test(e.key)) return; var z = tiles.indexOf(0), m = { ArrowUp: z + N, ArrowDown: z - N, ArrowLeft: z + 1, ArrowRight: z - 1 }[e.key]; if (m >= 0 && m < N * N && (e.key === 'ArrowUp' || e.key === 'ArrowDown' || Math.floor(m / N) === Math.floor(z / N))) { e.preventDefault(); move(m); } });
  size.addEventListener('change', start);
  root.appendChild(h('div', { class: 'kp-game-wrap' }, [KP.row([size, KP.btn('Shuffle', start)]), info, grid]));
  start();
});
