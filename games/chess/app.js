KP.mount(function (root) {
  // Board: 64 squares, index = row*8+col, row 0 = rank 8. White pieces upper case (PNBRQK), black lower case.
  var h = KP.h, FILES = 'abcdefgh';
  var N8 = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]], K8 = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]];
  var DIAG = [[-1, -1], [-1, 1], [1, -1], [1, 1]], ORTH = [[-1, 0], [1, 0], [0, -1], [0, 1]];
  var VAL = { P: 100, N: 320, B: 330, R: 500, Q: 900, K: 0 }, MATE = 100000;
  var PST = {
    P: [0, 0, 0, 0, 0, 0, 0, 0, 50, 50, 50, 50, 50, 50, 50, 50, 10, 10, 20, 30, 30, 20, 10, 10, 5, 5, 10, 25, 25, 10, 5, 5, 0, 0, 0, 20, 20, 0, 0, 0, 5, -5, -10, 0, 0, -10, -5, 5, 5, 10, 10, -20, -20, 10, 10, 5, 0, 0, 0, 0, 0, 0, 0, 0],
    N: [-50, -40, -30, -30, -30, -30, -40, -50, -40, -20, 0, 0, 0, 0, -20, -40, -30, 0, 10, 15, 15, 10, 0, -30, -30, 5, 15, 20, 20, 15, 5, -30, -30, 0, 15, 20, 20, 15, 0, -30, -30, 5, 10, 15, 15, 10, 5, -30, -40, -20, 0, 5, 5, 0, -20, -40, -50, -40, -30, -30, -30, -30, -40, -50],
    B: [-20, -10, -10, -10, -10, -10, -10, -20, -10, 0, 0, 0, 0, 0, 0, -10, -10, 0, 5, 10, 10, 5, 0, -10, -10, 5, 5, 10, 10, 5, 5, -10, -10, 0, 10, 10, 10, 10, 0, -10, -10, 10, 10, 10, 10, 10, 10, -10, -10, 5, 0, 0, 0, 0, 5, -10, -20, -10, -10, -10, -10, -10, -10, -20],
    R: [0, 0, 0, 0, 0, 0, 0, 0, 5, 10, 10, 10, 10, 10, 10, 5, -5, 0, 0, 0, 0, 0, 0, -5, -5, 0, 0, 0, 0, 0, 0, -5, -5, 0, 0, 0, 0, 0, 0, -5, -5, 0, 0, 0, 0, 0, 0, -5, -5, 0, 0, 0, 0, 0, 0, -5, 0, 0, 0, 5, 5, 0, 0, 0],
    Q: [-20, -10, -10, -5, -5, -10, -10, -20, -10, 0, 0, 0, 0, 0, 0, -10, -10, 0, 5, 5, 5, 5, 0, -10, -5, 0, 5, 5, 5, 5, 0, -5, 0, 0, 5, 5, 5, 5, 0, -5, -10, 5, 5, 5, 5, 5, 0, -10, -10, 0, 5, 0, 0, 0, 0, -10, -20, -10, -10, -5, -5, -10, -10, -20],
    K: [-30, -40, -40, -50, -50, -40, -40, -30, -30, -40, -40, -50, -50, -40, -40, -30, -30, -40, -40, -50, -50, -40, -40, -30, -30, -40, -40, -50, -50, -40, -40, -30, -20, -30, -30, -40, -40, -30, -30, -20, -10, -20, -20, -20, -20, -20, -20, -10, 20, 20, 0, 0, 0, 0, 20, 20, 20, 30, 10, 0, 0, 10, 30, 20],
    KE: [-50, -40, -30, -20, -20, -30, -40, -50, -30, -20, -10, 0, 0, -10, -20, -30, -30, -10, 20, 30, 30, 20, -10, -30, -30, -10, 30, 40, 40, 30, -10, -30, -30, -10, 30, 40, 40, 30, -10, -30, -30, -10, 20, 30, 30, 20, -10, -30, -30, -30, 0, 0, 0, 0, -30, -30, -50, -30, -30, -30, -30, -30, -30, -50]
  };
  var GLYPH = { K: '♚', Q: '♛', R: '♜', B: '♝', N: '♞', P: '♟' };
  function col(p) { return !p ? null : p === p.toUpperCase() ? 'w' : 'b'; }
  function sq(i) { return FILES[i & 7] + (8 - (i >> 3)); }
  function initial() {
    var b = [], back = 'rnbqkbnr';
    for (var i = 0; i < 64; i++) { var r = i >> 3, c = i & 7; b.push(r === 0 ? back[c] : r === 1 ? 'p' : r === 6 ? 'P' : r === 7 ? back[c].toUpperCase() : ''); }
    return { b: b, turn: 'w', cs: { K: 1, Q: 1, k: 1, q: 1 }, ep: -1, half: 0, full: 1 };
  }
  function attacked(b, t, by) {
    var r = t >> 3, c = t & 7, i, rr, cc, p;
    var pr = by === 'w' ? r + 1 : r - 1;
    if (pr >= 0 && pr < 8) for (i = -1; i <= 1; i += 2) { cc = c + i; if (cc >= 0 && cc < 8 && b[pr * 8 + cc] === (by === 'w' ? 'P' : 'p')) return true; }
    for (i = 0; i < 8; i++) { rr = r + N8[i][0]; cc = c + N8[i][1]; if (rr >= 0 && rr < 8 && cc >= 0 && cc < 8 && b[rr * 8 + cc] === (by === 'w' ? 'N' : 'n')) return true; }
    for (i = 0; i < 8; i++) { rr = r + K8[i][0]; cc = c + K8[i][1]; if (rr >= 0 && rr < 8 && cc >= 0 && cc < 8 && b[rr * 8 + cc] === (by === 'w' ? 'K' : 'k')) return true; }
    function slide(dirs, a, q) {
      for (var d = 0; d < 4; d++) { var y = r + dirs[d][0], x = c + dirs[d][1]; while (y >= 0 && y < 8 && x >= 0 && x < 8) { p = b[y * 8 + x]; if (p) { if (col(p) === by && (p.toUpperCase() === a || p.toUpperCase() === q)) return true; break; } y += dirs[d][0]; x += dirs[d][1]; } }
      return false;
    }
    return slide(DIAG, 'B', 'Q') || slide(ORTH, 'R', 'Q');
  }
  function gen(s, capsOnly) {
    var b = s.b, me = s.turn, op = me === 'w' ? 'b' : 'w', out = [];
    function add(f, t, x) { var m = { f: f, t: t, cap: b[t] || (x && x.ep ? 'p' : ''), pv: VAL[b[f].toUpperCase()] / 100 }; if (x) for (var k in x) m[k] = x[k]; out.push(m); }
    for (var i = 0; i < 64; i++) {
      var p = b[i]; if (!p || col(p) !== me) continue;
      var T = p.toUpperCase(), r = i >> 3, c = i & 7, k, y, x, t;
      if (T === 'P') {
        var dir = me === 'w' ? -1 : 1, last = me === 'w' ? 0 : 7, start = me === 'w' ? 6 : 1; y = r + dir;
        if (y < 0 || y > 7) continue;
        if (!capsOnly && !b[y * 8 + c]) {
          if (y === last) 'QRBN'.split('').forEach(function (q) { add(i, y * 8 + c, { pr: q }); }); else add(i, y * 8 + c);
          if (r === start && !b[(y + dir) * 8 + c]) add(i, (y + dir) * 8 + c, { dbl: 1 });
        }
        for (k = -1; k <= 1; k += 2) { x = c + k; if (x < 0 || x > 7) continue; t = y * 8 + x;
          if (b[t] && col(b[t]) === op) { if (y === last) 'QRBN'.split('').forEach(function (q) { add(i, t, { pr: q }); }); else add(i, t); }
          else if (t === s.ep) add(i, t, { ep: 1 }); }
      } else if (T === 'N' || T === 'K') {
        var L = T === 'N' ? N8 : K8;
        for (k = 0; k < 8; k++) { y = r + L[k][0]; x = c + L[k][1]; if (y < 0 || y > 7 || x < 0 || x > 7) continue; t = y * 8 + x; if (!b[t] ? !capsOnly : col(b[t]) === op) add(i, t); }
        if (T === 'K' && !capsOnly) {
          if (me === 'w' && i === 60) {
            if (s.cs.K && !b[61] && !b[62] && b[63] === 'R' && !attacked(b, 60, op) && !attacked(b, 61, op) && !attacked(b, 62, op)) add(60, 62, { cs: 1 });
            if (s.cs.Q && !b[59] && !b[58] && !b[57] && b[56] === 'R' && !attacked(b, 60, op) && !attacked(b, 59, op) && !attacked(b, 58, op)) add(60, 58, { cs: 1 });
          }
          if (me === 'b' && i === 4) {
            if (s.cs.k && !b[5] && !b[6] && b[7] === 'r' && !attacked(b, 4, op) && !attacked(b, 5, op) && !attacked(b, 6, op)) add(4, 6, { cs: 1 });
            if (s.cs.q && !b[3] && !b[2] && !b[1] && b[0] === 'r' && !attacked(b, 4, op) && !attacked(b, 3, op) && !attacked(b, 2, op)) add(4, 2, { cs: 1 });
          }
        }
      } else {
        var D = T === 'B' ? DIAG : T === 'R' ? ORTH : DIAG.concat(ORTH);
        for (k = 0; k < D.length; k++) { y = r + D[k][0]; x = c + D[k][1];
          while (y >= 0 && y < 8 && x >= 0 && x < 8) { t = y * 8 + x; if (!b[t]) { if (!capsOnly) add(i, t); } else { if (col(b[t]) === op) add(i, t); break; } y += D[k][0]; x += D[k][1]; } }
      }
    }
    return out;
  }
  function make(s, m) {
    var b = s.b.slice(), p = b[m.f], me = s.turn, cs = { K: s.cs.K, Q: s.cs.Q, k: s.cs.k, q: s.cs.q };
    b[m.t] = m.pr ? (me === 'w' ? m.pr : m.pr.toLowerCase()) : p; b[m.f] = '';
    if (m.ep) b[(m.f >> 3) * 8 + (m.t & 7)] = '';
    if (m.cs) { if (m.t === 62) { b[61] = b[63]; b[63] = ''; } else if (m.t === 58) { b[59] = b[56]; b[56] = ''; } else if (m.t === 6) { b[5] = b[7]; b[7] = ''; } else if (m.t === 2) { b[3] = b[0]; b[0] = ''; } }
    if (p === 'K') cs.K = cs.Q = 0; if (p === 'k') cs.k = cs.q = 0;
    [[63, 'K'], [56, 'Q'], [7, 'k'], [0, 'q']].forEach(function (z) { if (m.f === z[0] || m.t === z[0]) cs[z[1]] = 0; });
    return { b: b, turn: me === 'w' ? 'b' : 'w', cs: cs, ep: m.dbl ? (m.f + m.t) >> 1 : -1, half: (p.toUpperCase() === 'P' || m.cap) ? 0 : s.half + 1, full: s.full + (me === 'b' ? 1 : 0) };
  }
  function kingAt(b, c) { var k = c === 'w' ? 'K' : 'k'; return b.indexOf(k); }
  function inCheck(s) { return attacked(s.b, kingAt(s.b, s.turn), s.turn === 'w' ? 'b' : 'w'); }
  function legal(s, capsOnly) { var me = s.turn, op = me === 'w' ? 'b' : 'w'; return gen(s, capsOnly).filter(function (m) { var n = make(s, m); return !attacked(n.b, kingAt(n.b, me), op); }); }
  function evaluate(s) {
    var b = s.b, sc = 0, mat = 0, i, p;
    for (i = 0; i < 64; i++) { p = b[i]; if (p && p.toUpperCase() !== 'K' && p.toUpperCase() !== 'P') mat += VAL[p.toUpperCase()]; }
    var end = mat <= 2600;
    for (i = 0; i < 64; i++) {
      p = b[i]; if (!p) continue; var T = p.toUpperCase(), w = p === T, idx = w ? i : ((7 - (i >> 3)) * 8 + (i & 7));
      var v = VAL[T] + (T === 'K' && end ? PST.KE : PST[T])[idx]; sc += w ? v : -v;
    }
    return s.turn === 'w' ? sc : -sc;
  }
  function mscore(m) { return (m.cap ? VAL[m.cap.toUpperCase()] * 10 - m.pv : 0) + (m.pr === 'Q' ? 800 : 0); }
  function order(ms) { return ms.sort(function (a, b) { return mscore(b) - mscore(a); }); }
  var nodes = 0;
  function quiesce(s, a, be, d) {
    nodes++; var st = evaluate(s); if (st >= be) return be; if (st > a) a = st; if (d <= 0) return a;
    var ms = order(legal(s, true));
    for (var i = 0; i < ms.length; i++) { var v = -quiesce(make(s, ms[i]), -be, -a, d - 1); if (v >= be) return be; if (v > a) a = v; }
    return a;
  }
  function search(s, d, a, be, ply) {
    nodes++; if (s.half >= 100) return 0;
    var ms = legal(s); if (!ms.length) return inCheck(s) ? -(MATE - ply) : 0;
    if (d <= 0) return quiesce(s, a, be, 4);
    order(ms);
    for (var i = 0; i < ms.length; i++) { var v = -search(make(s, ms[i]), d - 1, -be, -a, ply + 1); if (v >= be) return be; if (v > a) a = v; }
    return a;
  }
  function think(s, lvl) {
    var ms = order(legal(s)), best = null, bv = -Infinity, d = lvl === 1 ? 1 : lvl === 2 ? 2 : lvl === 3 ? 3 : 4, noise = lvl === 1 ? 120 : lvl === 2 ? 15 : 0; nodes = 0;
    ms.forEach(function (m) {
      var n = make(s, m), v = -search(n, d - 1, -Infinity, -bv + noise + 1, 1);
      if (seen[key(n)] >= 2) v = 0;
      v += noise ? (Math.random() * noise) : 0;
      if (v > bv) { bv = v; best = m; }
    });
    return best;
  }
  function key(s) { return s.b.join(',') + s.turn + s.cs.K + s.cs.Q + s.cs.k + s.cs.q + s.ep; }
  function san(s, m) {
    var p = s.b[m.f].toUpperCase(), out;
    if (m.cs) out = (m.t & 7) === 6 ? 'O-O' : 'O-O-O';
    else {
      var dis = '';
      if (p !== 'P') {
        var others = legal(s).filter(function (o) { return o.t === m.t && o.f !== m.f && s.b[o.f] === s.b[m.f]; });
        if (others.length) { var sameF = others.some(function (o) { return (o.f & 7) === (m.f & 7); }), sameR = others.some(function (o) { return (o.f >> 3) === (m.f >> 3); }); dis = !sameF ? FILES[m.f & 7] : !sameR ? String(8 - (m.f >> 3)) : sq(m.f); }
      }
      out = (p === 'P' ? (m.cap ? FILES[m.f & 7] : '') : p + dis) + (m.cap ? 'x' : '') + sq(m.t) + (m.pr ? '=' + m.pr : '');
    }
    var n = make(s, m); if (inCheck(n)) out += legal(n).length ? '+' : '#';
    return out;
  }
  function insufficient(b) {
    var pcs = b.filter(function (p) { return p && p.toUpperCase() !== 'K'; });
    if (!pcs.length) return true;
    return pcs.length === 1 && /[BN]/i.test(pcs[0]);
  }
  // ---- UI
  var S, hist, sans, seen, sel = -1, targets = [], lastMv = null, over = '', busy = false;
  var mode = KP.select([['cpu', 'vs Computer'], ['2p', '2 players on one device']]), side = KP.select([['w', 'I play White'], ['b', 'I play Black']]), lvl = KP.select([[1, 'Easy'], [2, 'Medium'], [3, 'Hard'], [4, 'Expert']]), promo = KP.select([['Q', 'Queen'], ['R', 'Rook'], ['B', 'Bishop'], ['N', 'Knight']]);
  lvl.value = 2;
  var board = h('div', { class: 'kp-ch', role: 'grid', 'aria-label': 'Chess board' }), msg = h('p', { class: 'kp-ch-msg' }), list = h('ol', { class: 'kp-ch-moves' }), capW = h('div', { class: 'kp-ch-cap' }), capB = h('div', { class: 'kp-ch-cap' });
  var flip = false, stats = KP.store.get('chess', { w: 0, l: 0, d: 0 }), statP = h('p', { class: 'kp-note' });
  function human() { return mode.value === '2p' || S.turn === side.value; }
  function newGame() { S = initial(); hist = []; sans = []; seen = {}; seen[key(S)] = 1; sel = -1; targets = []; lastMv = null; over = ''; flip = mode.value === 'cpu' && side.value === 'b'; draw(); maybeCPU(); }
  function status() {
    var ms = legal(S), who = S.turn === 'w' ? 'White' : 'Black';
    if (!ms.length) { over = inCheck(S) ? 'Checkmate! ' + (S.turn === 'w' ? 'Black' : 'White') + ' wins.' : 'Stalemate – it is a draw.'; }
    else if (S.half >= 100) over = 'Draw by the 50-move rule.';
    else if (insufficient(S.b)) over = 'Draw – not enough pieces left to checkmate.';
    else if (seen[key(S)] >= 3) over = 'Draw by threefold repetition.';
    if (over) {
      if (mode.value === 'cpu') { var res = /wins/.test(over) ? (over.indexOf(side.value === 'w' ? 'White' : 'Black') >= 0 ? 'w' : 'l') : 'd'; stats[res]++; KP.store.set('chess', stats); }
      return over;
    }
    return who + ' to move' + (inCheck(S) ? ' – check!' : '') + (mode.value === 'cpu' && !human() ? ' (thinking…)' : '');
  }
  function draw() {
    board.innerHTML = '';
    var chk = inCheck(S) ? kingAt(S.b, S.turn) : -1;
    for (var v = 0; v < 64; v++) {
      var i = flip ? 63 - v : v, p = S.b[i], r = i >> 3, c = i & 7;
      var cls = 'kp-ch-c ' + ((r + c) % 2 ? 'd' : 'l') + (i === sel ? ' sel' : '') + (lastMv && (i === lastMv.f || i === lastMv.t) ? ' last' : '') + (i === chk ? ' chk' : '') + (targets.some(function (m) { return m.t === i; }) ? (p ? ' tgc' : ' tg') : '');
      var cell = h('button', { type: 'button', class: cls, 'aria-label': sq(i) + (p ? ' ' + (col(p) === 'w' ? 'white ' : 'black ') + { K: 'king', Q: 'queen', R: 'rook', B: 'bishop', N: 'knight', P: 'pawn' }[p.toUpperCase()] : ''), 'data-i': i, onclick: click });
      if (p) cell.appendChild(h('span', { class: 'kp-ch-p ' + col(p), text: GLYPH[p.toUpperCase()] + '\uFE0E' }));
      if ((flip ? r === 0 : r === 7)) cell.appendChild(h('i', { class: 'kp-ch-f', text: FILES[c] }));
      if ((flip ? c === 7 : c === 0)) cell.appendChild(h('i', { class: 'kp-ch-r', text: String(8 - r) }));
      board.appendChild(cell);
    }
    msg.textContent = over || status();
    list.innerHTML = ''; for (var k = 0; k < sans.length; k += 2) list.appendChild(h('li', { text: sans[k] + (sans[k + 1] ? '  ' + sans[k + 1] : '') })); list.scrollTop = list.scrollHeight;
    var start = { P: 8, N: 2, B: 2, R: 2, Q: 1 }, cw = '', cb = '';
    Object.keys(start).forEach(function (T) { var nw = S.b.filter(function (p) { return p === T; }).length, nb = S.b.filter(function (p) { return p === T.toLowerCase(); }).length; cb += GLYPH[T].repeat(Math.max(0, start[T] - nw)); cw += GLYPH[T].repeat(Math.max(0, start[T] - nb)); });
    capW.textContent = cw ? 'White took: ' + cw : ''; capB.textContent = cb ? 'Black took: ' + cb : '';
    statP.textContent = 'Your record vs computer: ' + stats.w + ' wins · ' + stats.l + ' losses · ' + stats.d + ' draws';
  }
  function play(m) {
    sans.push(san(S, m)); hist.push(S); S = make(S, m); lastMv = m; sel = -1; targets = [];
    var k = key(S); seen[k] = (seen[k] || 0) + 1; over = ''; status(); draw(); if (!over) maybeCPU();
  }
  function maybeCPU() {
    if (over || mode.value !== 'cpu' || S.turn === side.value) return;
    busy = true; msg.textContent = status();
    setTimeout(function () { var m = think(S, +lvl.value); busy = false; if (m) play(m); }, 60);
  }
  function click(e) {
    if (over || busy || !human()) return;
    var i = +e.currentTarget.getAttribute('data-i'), p = S.b[i];
    var mv = targets.filter(function (m) { return m.t === i; });
    if (mv.length) { play(mv.length > 1 ? mv.filter(function (m) { return m.pr === promo.value; })[0] || mv[0] : mv[0]); return; }
    if (p && col(p) === S.turn) { sel = i; targets = legal(S).filter(function (m) { return m.f === i; }); } else { sel = -1; targets = []; }
    draw();
  }
  function undo() {
    if (busy || !hist.length) return;
    var n = mode.value === 'cpu' ? (S.turn === side.value ? 2 : 1) : 1;
    while (n-- > 0 && hist.length) { var k = key(S); seen[k]--; S = hist.pop(); sans.pop(); }
    lastMv = null; over = ''; sel = -1; targets = []; draw(); maybeCPU();
  }
  mode.addEventListener('change', newGame); side.addEventListener('change', newGame);
  root.appendChild(KP.row([KP.field('Mode', mode), KP.field('Side', side), KP.field('Level', lvl), KP.field('Promote pawns to', promo)]));
  root.appendChild(KP.row([KP.btn('New game', newGame), KP.btn('↶ Undo', undo, 'ghost'), KP.btn('⇅ Flip board', function () { flip = !flip; draw(); }, 'ghost')]));
  root.appendChild(msg);
  root.appendChild(h('div', { class: 'kp-ch-wrap' }, [h('div', {}, [capB, board, capW]), h('div', { class: 'kp-ch-side' }, [h('b', { text: 'Moves' }), list])]));
  root.appendChild(statP);
  newGame();
});
