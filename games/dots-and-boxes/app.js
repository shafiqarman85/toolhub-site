KP.mount(function (root) {
  var h = KP.h, N = 5, svgNS = 'http://www.w3.org/2000/svg', size = KP.select([[4, '3 × 3 boxes'], [5, '4 × 4 boxes'], [6, '5 × 5 boxes']]); size.value = 5;
  var mode = KP.select([['cpu', 'vs Computer'], ['2p', '2 players']]), wrap = h('div', { class: 'kp-dab' }), info = h('p', { style: { fontWeight: 700 } }), H, V, B, turn, sc;
  function start() { N = +size.value; H = Array.from({ length: N }, function () { return new Array(N - 1).fill(0); }); V = Array.from({ length: N - 1 }, function () { return new Array(N).fill(0); }); B = Array.from({ length: N - 1 }, function () { return new Array(N - 1).fill(0); }); turn = 1; sc = [0, 0, 0]; draw(); }
  function sides(r, c) { return (H[r][c] ? 1 : 0) + (H[r + 1][c] ? 1 : 0) + (V[r][c] ? 1 : 0) + (V[r][c + 1] ? 1 : 0); }
  function move(t, r, c) {
    var A = t === 'h' ? H : V; if (A[r][c]) return false; A[r][c] = turn; var got = 0;
    for (var i = 0; i < N - 1; i++) for (var j = 0; j < N - 1; j++) if (!B[i][j] && sides(i, j) === 4) { B[i][j] = turn; sc[turn]++; got++; }
    if (!got) turn = 3 - turn; draw();
    if (sc[1] + sc[2] === (N - 1) * (N - 1)) { info.textContent = sc[1] === sc[2] ? "It's a draw!" : (sc[1] > sc[2] ? 'Blue wins!' : (mode.value === 'cpu' ? 'Computer wins!' : 'Orange wins!')) + ' ' + sc[1] + ' – ' + sc[2]; return true; }
    if (turn === 2 && mode.value === 'cpu') setTimeout(cpu, 350); return true;
  }
  function all() { var m = []; H.forEach(function (row, r) { row.forEach(function (v, c) { if (!v) m.push(['h', r, c]); }); }); V.forEach(function (row, r) { row.forEach(function (v, c) { if (!v) m.push(['v', r, c]); }); }); return m; }
  function boxesOf(t, r, c) { var b = []; if (t === 'h') { if (r > 0) b.push([r - 1, c]); if (r < N - 1) b.push([r, c]); } else { if (c > 0) b.push([r, c - 1]); if (c < N - 1) b.push([r, c]); } return b; }
  function cpu() {
    var ms = all(); if (!ms.length) return;
    var take = ms.filter(function (m) { return boxesOf(m[0], m[1], m[2]).some(function (b) { return sides(b[0], b[1]) === 3; }); });
    var safe = ms.filter(function (m) { return boxesOf(m[0], m[1], m[2]).every(function (b) { return sides(b[0], b[1]) < 2; }); });
    var pick = (take.length ? take : safe.length ? safe : ms); var m = pick[Math.floor(Math.random() * pick.length)]; move(m[0], m[1], m[2]);
  }
  function draw() {
    var S = 60, P = 20, w = P * 2 + S * (N - 1), svg = document.createElementNS(svgNS, 'svg'); svg.setAttribute('viewBox', '0 0 ' + w + ' ' + w); svg.setAttribute('class', 'kp-dab-svg');
    function el(t, a) { var e = document.createElementNS(svgNS, t); for (var k in a) e.setAttribute(k, a[k]); svg.appendChild(e); return e; }
    var col = ['#1d4a4e', '#38bdf8', '#fb923c'];
    B.forEach(function (row, r) { row.forEach(function (v, c) { if (v) el('rect', { x: P + c * S + 4, y: P + r * S + 4, width: S - 8, height: S - 8, rx: 6, fill: col[v], opacity: .35 }); }); });
    H.forEach(function (row, r) { row.forEach(function (v, c) { var l = el('line', { x1: P + c * S, y1: P + r * S, x2: P + (c + 1) * S, y2: P + r * S, stroke: col[v], 'stroke-width': v ? 7 : 5, 'stroke-linecap': 'round', class: v ? '' : 'kp-dab-l' }); var hit = el('line', { x1: P + c * S + 8, y1: P + r * S, x2: P + (c + 1) * S - 8, y2: P + r * S, stroke: 'transparent', 'stroke-width': 22, style: 'cursor:pointer' }); hit.addEventListener('click', function () { if (mode.value === 'cpu' && turn === 2) return; move('h', r, c); }); }); });
    V.forEach(function (row, r) { row.forEach(function (v, c) { el('line', { x1: P + c * S, y1: P + r * S, x2: P + c * S, y2: P + (r + 1) * S, stroke: col[v], 'stroke-width': v ? 7 : 5, 'stroke-linecap': 'round' }); var hit = el('line', { x1: P + c * S, y1: P + r * S + 8, x2: P + c * S, y2: P + (r + 1) * S - 8, stroke: 'transparent', 'stroke-width': 22, style: 'cursor:pointer' }); hit.addEventListener('click', function () { if (mode.value === 'cpu' && turn === 2) return; move('v', r, c); }); }); });
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) el('circle', { cx: P + c * S, cy: P + r * S, r: 6, fill: '#f5f0e7' });
    wrap.innerHTML = ''; wrap.appendChild(svg);
    info.textContent = '🔵 Blue ' + sc[1] + ' · 🟠 ' + (mode.value === 'cpu' ? 'Computer ' : 'Orange ') + sc[2] + ' · ' + (turn === 1 ? 'Blue' : (mode.value === 'cpu' ? 'Computer' : 'Orange')) + ' to play';
  }
  [size, mode].forEach(function (x) { x.addEventListener('change', start); });
  root.appendChild(h('div', { class: 'kp-game-wrap' }, [KP.row([size, mode, KP.btn('New game', start)]), info, wrap, h('p', { class: 'kp-note', text: 'Draw a line between two dots. Close a box to score and play again.' })]));
  start();
});
