KP.mount(function (root) {
  // Board: 64 cells, 0 empty, 1 red man, 2 red king (player, moves up), -1 black man, -2 black king (moves down)
  var h = KP.h, b, turn, sel, moves, over, last = null, hist = [];
  var mode = KP.select([['cpu', 'vs Computer'], ['2p', '2 players on one device']]), lvl = KP.select([[2, 'Easy'], [4, 'Medium'], [6, 'Hard']]); lvl.value = 4;
  var board = h('div', { class: 'kp-ck', role: 'grid', 'aria-label': 'Checkers board' }), msg = h('p', { style: { fontWeight: 700, fontSize: '1.1rem' } }), sc = h('p');
  var wins = KP.store.get('ck', { r: 0, b: 0 });
  function side(p) { return p > 0 ? 1 : p < 0 ? -1 : 0; }
  function init() { b = new Array(64).fill(0); for (var i = 0; i < 64; i++) { var r = i >> 3, c = i & 7; if ((r + c) % 2) { if (r < 3) b[i] = -1; else if (r > 4) b[i] = 1; } } }
  function jumpsFrom(bd, i, s) {
    var p = bd[i], r = i >> 3, c = i & 7, out = [], dirs = Math.abs(p) === 2 ? [-1, 1] : [s === 1 ? -1 : 1];
    dirs.forEach(function (dr) { [-1, 1].forEach(function (dc) {
      var mr = r + dr, mc = c + dc, tr = r + 2 * dr, tc = c + 2 * dc;
      if (tr < 0 || tr > 7 || tc < 0 || tc > 7) return;
      if (side(bd[mr * 8 + mc]) === -s && bd[tr * 8 + tc] === 0) out.push([tr * 8 + tc, mr * 8 + mc]);
    }); });
    return out;
  }
  function chains(bd, i, s, path, caps, acc) {
    var js = jumpsFrom(bd, i, s), p = bd[i];
    if (!js.length || (caps.length && Math.abs(p) === 1 && ((s === 1 && (i >> 3) === 0) || (s === -1 && (i >> 3) === 7)))) { if (caps.length) acc.push({ path: path.slice(), caps: caps.slice() }); return; }
    js.forEach(function (j) {
      var t = j[0], m = j[1], keep = bd[m]; bd[t] = p; bd[i] = 0; bd[m] = 0;
      var crowned = Math.abs(p) === 1 && ((s === 1 && (t >> 3) === 0) || (s === -1 && (t >> 3) === 7));
      if (crowned) acc.push({ path: path.concat(t), caps: caps.concat(m) });
      else chains(bd, t, s, path.concat(t), caps.concat(m), acc);
      bd[i] = p; bd[t] = 0; bd[m] = keep;
    });
  }
  function legal(bd, s) {
    var caps = [], steps = [];
    for (var i = 0; i < 64; i++) {
      if (side(bd[i]) !== s) continue;
      chains(bd, i, s, [i], [], caps);
      var r = i >> 3, c = i & 7, dirs = Math.abs(bd[i]) === 2 ? [-1, 1] : [s === 1 ? -1 : 1];
      dirs.forEach(function (dr) { [-1, 1].forEach(function (dc) { var tr = r + dr, tc = c + dc; if (tr >= 0 && tr < 8 && tc >= 0 && tc < 8 && bd[tr * 8 + tc] === 0) steps.push({ path: [i, tr * 8 + tc], caps: [] }); }); });
    }
    return caps.length ? caps : steps;
  }
  function apply(bd, mv) {
    var from = mv.path[0], to = mv.path[mv.path.length - 1], p = bd[from];
    bd[from] = 0; mv.caps.forEach(function (m) { bd[m] = 0; });
    if (p === 1 && (to >> 3) === 0) p = 2; if (p === -1 && (to >> 3) === 7) p = -2; bd[to] = p;
  }
  function evalB(bd) { var s = 0; for (var i = 0; i < 64; i++) { var p = bd[i]; if (!p) continue; var r = i >> 3, v = Math.abs(p) === 2 ? 175 : 100 + (p > 0 ? (7 - r) : r) * 4; if ((i & 7) === 0 || (i & 7) === 7) v += 4; s += p < 0 ? v : -v; } return s; }
  function mm(bd, d, al, be, s) {
    var ms = legal(bd, s);
    if (!ms.length) return s === -1 ? -100000 - d : 100000 + d;
    if (!d) return evalB(bd);
    var best = s === -1 ? -Infinity : Infinity;
    for (var k = 0; k < ms.length; k++) { var c = bd.slice(); apply(c, ms[k]); var v = mm(c, d - 1, al, be, -s);
      if (s === -1) { best = Math.max(best, v); al = Math.max(al, v); } else { best = Math.min(best, v); be = Math.min(be, v); } if (al >= be) break; }
    return best;
  }
  function cpu() { var ms = legal(b, -1), bv = -Infinity, bm = ms[0]; ms.forEach(function (m) { var c = b.slice(); apply(c, m); var v = mm(c, +lvl.value - 1, -Infinity, Infinity, 1) + Math.random() * 3; if (v > bv) { bv = v; bm = m; } }); return bm; }
  function count(s) { return b.filter(function (p) { return side(p) === s; }).length; }
  function status() {
    sc.textContent = 'Red ' + count(1) + ' pieces · Black ' + count(-1) + ' pieces  |  Wins – Red ' + wins.r + ', Black ' + wins.b;
    moves = legal(b, turn);
    if (!moves.length) { over = true; var w = turn === 1 ? 'Black' : 'Red'; msg.textContent = (mode.value === 'cpu' ? (w === 'Red' ? 'You win! 🎉' : 'The computer wins.') : w + ' wins! 🎉'); wins[w === 'Red' ? 'r' : 'b']++; KP.store.set('ck', wins); return; }
    msg.textContent = (turn === 1 ? '🔴 Red' : '⚫ Black') + ' to move' + (moves[0].caps.length ? ' – you must capture!' : '');
  }
  function play(mv) {
    hist.push({ b: b.slice(), turn: turn }); apply(b, mv); last = mv; sel = null; turn = -turn; status(); draw();
    if (!over && turn === -1 && mode.value === 'cpu') { msg.textContent = '⚫ Computer is thinking…'; setTimeout(function () { play(cpu()); }, 250); }
  }
  function click(i) {
    if (over || (mode.value === 'cpu' && turn === -1)) return;
    if (side(b[i]) === turn && moves.some(function (m) { return m.path[0] === i; })) { sel = i; draw(); return; }
    if (sel == null) return;
    var opts = moves.filter(function (m) { return m.path[0] === sel && m.path[m.path.length - 1] === i; });
    if (opts.length) { opts.sort(function (a, c) { return c.caps.length - a.caps.length; }); play(opts[0]); }
  }
  function draw() {
    board.innerHTML = '';
    var targets = sel == null ? [] : moves.filter(function (m) { return m.path[0] === sel; }).map(function (m) { return m.path[m.path.length - 1]; });
    var movable = moves ? moves.map(function (m) { return m.path[0]; }) : [];
    for (var i = 0; i < 64; i++) (function (i) {
      var dark = ((i >> 3) + (i & 7)) % 2, p = b[i], cls = 'kp-ck-c' + (dark ? ' d' : '') + (i === sel ? ' sel' : '') + (targets.indexOf(i) >= 0 ? ' tg' : '') + (last && last.path.indexOf(i) >= 0 ? ' last' : '');
      var cell = h('button', { type: 'button', class: cls, 'aria-label': 'Square ' + (i + 1), onclick: function () { click(i); } });
      if (p) cell.appendChild(h('span', { class: 'kp-ck-p ' + (p > 0 ? 'r' : 'b') + (Math.abs(p) === 2 ? ' k' : '') + (!over && side(p) === turn && movable.indexOf(i) >= 0 && !(mode.value === 'cpu' && turn === -1) ? ' can' : '') }));
      board.appendChild(cell);
    })(i);
  }
  function start() { init(); turn = 1; sel = null; over = false; last = null; hist = []; status(); draw(); }
  function undo() { if (!hist.length) return; var x = hist.pop(); if (mode.value === 'cpu' && x.turn === -1 && hist.length) x = hist.pop(); b = x.b; turn = x.turn; over = false; sel = null; last = null; status(); draw(); }
  root.appendChild(h('div', { class: 'kp-game-wrap' }, [KP.row([mode, lvl, KP.btn('New game', start), KP.btn('Undo', undo, 'ghost')]), msg, board, sc,
    h('small', { text: 'You are Red and move up the board. Captures are compulsory; keep jumping when you can. Reach the far row to crown a king, which moves both ways.' })]));
  mode.addEventListener('change', start);
  start();
});
