KP.mount(function (root) {
  var h = KP.h, R = 6, C = 7, b, turn, over, wins = KP.store.get('c4', { r: 0, y: 0, d: 0 });
  var mode = KP.select([['cpu', 'vs Computer'], ['2p', '2 players on one device']]), lvl = KP.select([[2, 'Easy'], [4, 'Medium'], [6, 'Hard']]); lvl.value = 4;
  var board = h('div', { class: 'kp-c4' }), msg = h('p', { style: { fontWeight: 700, fontSize: '1.15rem' } }), sc = h('p');
  function drop(bd, c, p) { for (var r = R - 1; r >= 0; r--) if (!bd[r][c]) { bd[r][c] = p; return r; } return -1; }
  function win(bd, p) { var D = [[0, 1], [1, 0], [1, 1], [1, -1]]; for (var r = 0; r < R; r++) for (var c = 0; c < C; c++) { if (bd[r][c] !== p) continue; for (var k = 0; k < 4; k++) { var dr = D[k][0], dc = D[k][1], n = 1; while (n < 4) { var rr = r + dr * n, cc = c + dc * n; if (rr < 0 || rr >= R || cc < 0 || cc >= C || bd[rr][cc] !== p) break; n++; } if (n === 4) return true; } } return false; }
  function full(bd) { return bd[0].every(Boolean); }
  function score(bd) { var s = 0, W = [[0, 1], [1, 0], [1, 1], [1, -1]]; for (var c = 0; c < R; c++) if (bd[c][3] === 2) s += 3; else if (bd[c][3] === 1) s -= 3;
    for (var r = 0; r < R; r++) for (c = 0; c < C; c++) W.forEach(function (d) { var a = 0, o = 0; for (var n = 0; n < 4; n++) { var rr = r + d[0] * n, cc = c + d[1] * n; if (rr < 0 || rr >= R || cc < 0 || cc >= C) return; if (bd[rr][cc] === 2) a++; else if (bd[rr][cc] === 1) o++; } if (!o) s += [0, 1, 5, 50, 10000][a]; if (!a) s -= [0, 1, 6, 60, 10000][o]; }); return s; }
  function mm(bd, d, al, be, max) {
    if (win(bd, 2)) return 100000 + d; if (win(bd, 1)) return -100000 - d; if (!d || full(bd)) return score(bd);
    var order = [3, 2, 4, 1, 5, 0, 6], best = max ? -Infinity : Infinity;
    for (var i = 0; i < 7; i++) { var c = order[i], r = drop(bd, c, max ? 2 : 1); if (r < 0) continue; var v = mm(bd, d - 1, al, be, !max); bd[r][c] = 0;
      if (max) { best = Math.max(best, v); al = Math.max(al, v); } else { best = Math.min(best, v); be = Math.min(be, v); } if (al >= be) break; }
    return best;
  }
  function cpu() { var bestV = -Infinity, bestC = 3, order = [3, 2, 4, 1, 5, 0, 6]; order.forEach(function (c) { var r = drop(b, c, 2); if (r < 0) return; var v = mm(b, +lvl.value - 1, -Infinity, Infinity, false) + (Math.random() - .5); b[r][c] = 0; if (v > bestV) { bestV = v; bestC = c; } }); return bestC; }
  function start() { b = Array.from({ length: R }, function () { return new Array(C).fill(0); }); turn = 1; over = false; draw(); msg.textContent = '🔴 Red to play'; }
  function play(c) {
    if (over || drop(b, c, turn) < 0) return; draw();
    if (win(b, turn)) { over = true; msg.textContent = (turn === 1 ? '🔴 Red' : '🟡 Yellow') + ' wins!'; wins[turn === 1 ? 'r' : 'y']++; }
    else if (full(b)) { over = true; msg.textContent = "It's a draw!"; wins.d++; }
    else { turn = 3 - turn; msg.textContent = turn === 1 ? '🔴 Red to play' : '🟡 Yellow to play'; }
    KP.store.set('c4', wins); sc.textContent = 'Red ' + wins.r + ' · Yellow ' + wins.y + ' · Draws ' + wins.d;
    if (!over && turn === 2 && mode.value === 'cpu') { msg.textContent = '🟡 Computer is thinking…'; setTimeout(function () { play(cpu()); }, 120); }
  }
  function draw() { board.innerHTML = ''; for (var r = 0; r < R; r++) for (var c = 0; c < C; c++) (function (c, v) { board.appendChild(h('button', { type: 'button', class: 'kp-c4-c' + (v === 1 ? ' red' : v === 2 ? ' yel' : ''), 'aria-label': 'Column ' + (c + 1), onclick: function () { if (mode.value === 'cpu' && turn === 2) return; play(c); } })); })(c, b[r][c]); }
  root.appendChild(h('div', { class: 'kp-game-wrap' }, [KP.row([mode, lvl, KP.btn('New game', start)]), msg, board, sc]));
  sc.textContent = 'Red ' + wins.r + ' · Yellow ' + wins.y + ' · Draws ' + wins.d; start();
});
