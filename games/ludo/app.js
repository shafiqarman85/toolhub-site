KP.mount(function (root) {
  var h = KP.h, COL = ['#e53935', '#2e9e4f', '#f2b705', '#1e6fd9'], NAME = ['Red', 'Green', 'Yellow', 'Blue'], START = [0, 13, 26, 39], SAFE = [0, 8, 13, 21, 26, 34, 39, 47];
  var LOOP = [], i, HOME = [[], [], [], []], BASE = [[[1, 1], [1, 4], [4, 1], [4, 4]], [[1, 10], [1, 13], [4, 10], [4, 13]], [[10, 10], [10, 13], [13, 10], [13, 13]], [[10, 1], [10, 4], [13, 1], [13, 4]]];
  for (i = 1; i <= 5; i++) LOOP.push([6, i]); for (i = 5; i >= 0; i--) LOOP.push([i, 6]); LOOP.push([0, 7]);
  for (i = 0; i <= 5; i++) LOOP.push([i, 8]); for (i = 9; i <= 14; i++) LOOP.push([6, i]); LOOP.push([7, 14]);
  for (i = 14; i >= 9; i--) LOOP.push([8, i]); for (i = 9; i <= 14; i++) LOOP.push([i, 8]); LOOP.push([14, 7]);
  for (i = 14; i >= 9; i--) LOOP.push([i, 6]); for (i = 5; i >= 0; i--) LOOP.push([8, i]); LOOP.push([7, 0]); LOOP.push([6, 0]);
  for (i = 1; i <= 5; i++) { HOME[0].push([7, i]); HOME[1].push([i, 7]); HOME[2].push([7, 14 - i]); HOME[3].push([14 - i, 7]); }
  var FIN = [[7, 6.25], [6.25, 7], [7, 7.75], [7.75, 7]];
  var MODES = [['1v3', 'You vs 3 computers'], ['1v1', 'You vs 1 computer'], ['2p', '2 players (one device)'], ['3p', '3 players (one device)'], ['4p', '4 players (one device)'], ['2v2', '2 players + 2 computers']];
  var mode = KP.select(MODES), wins = KP.store.get('ludo', { games: 0, won: 0 });
  var board = h('div', { class: 'kp-ludo', role: 'application', 'aria-label': 'Ludo board' }), msg = h('p', { class: 'kp-ludo-msg', 'aria-live': 'polite' });
  var die = h('button', { type: 'button', class: 'kp-ludo-die', text: '🎲', 'aria-label': 'Roll the dice', onclick: function () { if (canRoll()) roll(); } }), sc = h('p', { class: 'kp-note' });
  var players, cpu, tok, turn, dv, phase, sixes, busy, over, timer;
  function setup() {
    var m = mode.value; players = m === '1v1' || m === '2p' ? [0, 2] : m === '3p' ? [0, 1, 2] : [0, 1, 2, 3];
    cpu = { 0: false, 1: m === '1v3', 2: m === '1v3' || m === '1v1', 3: m === '1v3' }; if (m === '2v2') cpu = { 0: false, 1: true, 2: false, 3: true };
    tok = [[-1, -1, -1, -1], [-1, -1, -1, -1], [-1, -1, -1, -1], [-1, -1, -1, -1]]; turn = 0; dv = 0; phase = 'roll'; sixes = 0; busy = false; over = false; clearTimeout(timer);
    drawBoard(); drawTokens(); status();
  }
  function cellOf(p, k, pos) { if (pos < 0) return BASE[p][k]; if (pos <= 50) return LOOP[(START[p] + pos) % 52]; if (pos <= 55) return HOME[p][pos - 51]; return FIN[p]; }
  function loopIdx(p, pos) { return pos >= 0 && pos <= 50 ? (START[p] + pos) % 52 : -1; }
  function drawBoard() {
    board.innerHTML = '';
    for (var r = 0; r < 15; r++) for (var c = 0; c < 15; c++) {
      var cls = 'kp-ludo-c', st = null, txt = '';
      var bq = r < 6 && c < 6 ? 0 : r < 6 && c > 8 ? 1 : r > 8 && c > 8 ? 2 : r > 8 && c < 6 ? 3 : -1;
      if (bq >= 0) { var rr = r % 9 === r ? r : r - 9, cc = c % 9 === c ? c : c - 9; st = { background: (rr >= 1 && rr <= 4 && cc >= 1 && cc <= 4) ? '#fff' : COL[bq] }; cls += ' base'; }
      else if (r >= 6 && r <= 8 && c >= 6 && c <= 8) { cls += ' mid'; }
      else {
        var li = -1; LOOP.forEach(function (x, k) { if (x[0] === r && x[1] === c) li = k; });
        HOME.forEach(function (hm, p) { hm.forEach(function (x) { if (x[0] === r && x[1] === c) st = { background: COL[p] }; }); });
        if (li >= 0) { var sp = START.indexOf(li); if (sp >= 0) { st = { background: COL[sp] }; txt = '➤'; } else if (SAFE.indexOf(li) >= 0) txt = '★'; }
      }
      board.appendChild(h('div', { class: cls, style: Object.assign({ gridRow: r + 1, gridColumn: c + 1 }, st || {}), text: txt, 'aria-hidden': 'true' }));
    }
    board.appendChild(h('div', { class: 'kp-ludo-center', style: { background: 'conic-gradient(from -45deg,' + COL[1] + ' 0 90deg,' + COL[2] + ' 90deg 180deg,' + COL[3] + ' 180deg 270deg,' + COL[0] + ' 270deg 360deg)' } }));
    // arrows on start squares point along the path
    [[6, 1, 0], [1, 8, 90], [8, 13, 180], [13, 6, 270]].forEach(function (a) { var el = board.children[a[0] * 15 + a[1]]; el.style.transform = 'none'; el.innerHTML = '<span style="display:inline-block;transform:rotate(' + a[2] + 'deg)">➤</span>'; });
  }
  function movable() { if (phase !== 'move') return []; return legal(turn, dv).map(function (m) { return m.k; }); }
  function drawTokens() {
    [].slice.call(board.querySelectorAll('.kp-ludo-t')).forEach(function (n) { n.remove(); });
    var spots = {}, mv = movable();
    players.forEach(function (p) { tok[p].forEach(function (pos, k) { var c = cellOf(p, k, pos), key = c.join(','); (spots[key] = spots[key] || []).push([p, k, pos, c]); }); });
    Object.keys(spots).forEach(function (key) {
      var g = spots[key], n = g.length;
      g.forEach(function (t, j) {
        var p = t[0], k = t[1], c = t[3], can = p === turn && mv.indexOf(k) >= 0 && !cpu[p] && !busy, sz = n > 1 ? 4.6 : 6.2, off = n > 1 ? (j - (n - 1) / 2) * 1.6 : 0;
        board.appendChild(h('button', { type: 'button', class: 'kp-ludo-t' + (can ? ' can' : ''), 'aria-label': NAME[p] + ' token ' + (k + 1), disabled: !can,
          style: { background: 'radial-gradient(circle at 35% 30%,#fff8,' + COL[p] + ' 55%)', width: sz + '%', height: sz + '%', left: ((c[1] + 0.5) / 15 * 100 - sz / 2 + off) + '%', top: ((c[0] + 0.5) / 15 * 100 - sz / 2 + off * 0.4) + '%' },
          onclick: function () { if (can) move(p, k); } }));
      });
    });
  }
  function legal(p, d) {
    var out = [];
    tok[p].forEach(function (pos, k) {
      if (pos === 56) return;
      if (pos < 0) { if (d === 6) out.push({ k: k, to: 0 }); return; }
      if (pos + d <= 56) out.push({ k: k, to: pos + d });
    });
    var seen = {}; return out.filter(function (m) { var key = tok[p][m.k] + '>' + m.to; if (seen[key]) return false; seen[key] = 1; return true; });
  }
  function victims(p, to) { var L = loopIdx(p, to), v = []; if (L < 0 || SAFE.indexOf(L) >= 0) return v; players.forEach(function (q) { if (q === p) return; tok[q].forEach(function (pos, k) { if (loopIdx(q, pos) === L) v.push([q, k]); }); }); return v; }
  function canRoll() { return !over && phase === 'roll' && !busy && !cpu[turn]; }
  function status() {
    die.style.background = COL[turn]; die.disabled = !canRoll();
    if (over) return;
    msg.textContent = NAME[turn] + (cpu[turn] ? ' (computer)' : '') + (phase === 'roll' ? (cpu[turn] ? ' is rolling…' : ' – roll the dice') : (cpu[turn] ? ' is thinking…' : ' – rolled ' + dv + '. Tap a glowing token.'));
    sc.textContent = 'Games played: ' + wins.games + ' · You won: ' + wins.won;
    if (cpu[turn] && phase === 'roll') timer = setTimeout(roll, 700);
  }
  function roll() {
    if (over || busy) return; busy = true; var n = 0;
    (function spin() {
      dv = 1 + Math.floor(Math.random() * 6); die.textContent = '⚀⚁⚂⚃⚄⚅'[dv - 1];
      if (++n < 8) { setTimeout(spin, 55); return; }
      busy = false;
      if (dv === 6 && ++sixes === 3) { msg.textContent = NAME[turn] + ' rolled three 6s – turn lost.'; sixes = 0; return later(next); }
      var L = legal(turn, dv);
      if (!L.length) { msg.textContent = NAME[turn] + ' rolled ' + dv + ' – no move.'; return later(dv === 6 ? again : next); }
      phase = 'move';
      if (cpu[turn]) { status(); timer = setTimeout(function () { var b = best(turn, L); move(turn, b.k); }, 550); return; }
      var toks = L.map(function (m) { return m.k; }), allSame = L.length === 1 || L.every(function (m) { return tok[turn][m.k] === tok[turn][L[0].k]; });
      if (allSame) { drawTokens(); status(); timer = setTimeout(function () { move(turn, toks[0]); }, 350); return; }
      drawTokens(); status();
    })();
  }
  function later(fn) { die.disabled = true; timer = setTimeout(fn, 900); }
  function again() { phase = 'roll'; drawTokens(); status(); }
  function next() { sixes = 0; phase = 'roll'; var ix = players.indexOf(turn); turn = players[(ix + 1) % players.length]; drawTokens(); status(); }
  function move(p, k) {
    var m = legal(p, dv).filter(function (x) { return x.k === k; })[0]; if (!m || busy) return;
    busy = true; phase = 'anim'; drawTokens();
    (function step() {
      if (tok[p][k] < 0) tok[p][k] = 0; else tok[p][k]++;
      drawTokens();
      if (tok[p][k] < m.to) { setTimeout(step, 110); return; }
      busy = false;
      var v = victims(p, m.to); v.forEach(function (x) { tok[x[0]][x[1]] = -1; });
      var done = tok[p].every(function (x) { return x === 56; });
      if (done) { over = true; drawTokens(); var me = !cpu[p]; wins.games++; if (me && players.some(function (q) { return cpu[q]; })) wins.won++; KP.store.set('ludo', wins); msg.textContent = '🏆 ' + NAME[p] + (cpu[p] ? ' (computer)' : '') + ' wins! Press New game to play again.'; die.disabled = true; sc.textContent = 'Games played: ' + wins.games + ' · You won: ' + wins.won; return; }
      var bonus = dv === 6 || v.length || m.to === 56;
      if (v.length) msg.textContent = NAME[p] + ' captured ' + v.map(function (x) { return NAME[x[0]]; }).join(' and ') + '! Roll again.';
      else if (m.to === 56) msg.textContent = NAME[p] + ' got a token home! Roll again.';
      phase = 'wait'; drawTokens();
      timer = setTimeout(bonus ? again : next, v.length || m.to === 56 ? 800 : 250);
    })();
  }
  function danger(p, L) { if (L < 0 || SAFE.indexOf(L) >= 0) return false; return players.some(function (q) { return q !== p && tok[q].some(function (pos) { var Lq = loopIdx(q, pos); if (Lq < 0) return false; var d = (L - Lq + 52) % 52; return d >= 1 && d <= 6 && pos + d <= 50; }); }); }
  function best(p, L) {
    var top = null, bs = -1e9;
    L.forEach(function (m) {
      var from = tok[p][m.k], s = m.to / 10 + Math.random();
      if (m.to === 56) s += 100; if (victims(p, m.to).length) s += 80; if (from < 0) s += 60;
      if (from <= 50 && m.to > 50) s += 50; var Lt = loopIdx(p, m.to); if (Lt >= 0 && SAFE.indexOf(Lt) >= 0) s += 25;
      if (danger(p, Lt)) s -= 40; if (from >= 0 && danger(p, loopIdx(p, from))) s += 30;
      if (s > bs) { bs = s; top = m; }
    });
    return top;
  }
  document.addEventListener('keydown', function (e) { if ((e.key === ' ' || e.key === 'Enter') && e.target === document.body && canRoll()) { e.preventDefault(); roll(); } });
  mode.addEventListener('change', setup);
  root.appendChild(h('div', { class: 'kp-game-wrap' }, [KP.row([mode, KP.btn('New game', setup)]), h('div', { class: 'kp-ludo-bar' }, [die, msg]), board, sc,
    h('small', { text: 'Roll a 6 to bring a token out. A 6, a capture or getting a token home gives another roll; three 6s in a row lose the turn. Stars and coloured start squares are safe. Land exactly on the centre to finish.' })]));
  setup();
});
