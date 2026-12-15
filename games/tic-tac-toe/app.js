KP.mount(function (root) {
  var h = KP.h, b, turn, done, wins = KP.store.get('ttt', { x: 0, o: 0, d: 0 });
  var mode = KP.select([['hard', 'vs Computer (hard – never loses)'], ['easy', 'vs Computer (easy)'], ['2p', '2 players on one device']]);
  var grid = h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '8px', width: 'min(86vw,330px)' } });
  var msg = h('p', { style: { fontWeight: 700, fontSize: '1.15rem' } }), sc = h('p');
  var L = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
  function winner(s) { for (var i = 0; i < 8; i++) { var l = L[i]; if (s[l[0]] && s[l[0]] === s[l[1]] && s[l[1]] === s[l[2]]) return s[l[0]]; } return s.indexOf('') < 0 ? 'd' : null; }
  function minimax(s, p) {
    var w = winner(s); if (w === 'O') return { v: 1 }; if (w === 'X') return { v: -1 }; if (w === 'd') return { v: 0 };
    var best = { v: p === 'O' ? -2 : 2 };
    s.forEach(function (c, i) { if (c) return; s[i] = p; var r = minimax(s, p === 'O' ? 'X' : 'O'); s[i] = ''; if (p === 'O' ? r.v > best.v : r.v < best.v) best = { v: r.v, i: i }; });
    return best;
  }
  function start() { b = ['', '', '', '', '', '', '', '', '']; turn = 'X'; done = false; draw(); msg.textContent = 'X to play'; }
  function play(i) {
    if (done || b[i]) return;
    b[i] = turn; turn = turn === 'X' ? 'O' : 'X'; check();
    if (!done && mode.value !== '2p' && turn === 'O') {
      var free = b.map(function (c, j) { return c ? -1 : j; }).filter(function (j) { return j >= 0; });
      var m = mode.value === 'easy' && Math.random() < 0.6 ? free[Math.floor(Math.random() * free.length)] : minimax(b.slice(), 'O').i;
      setTimeout(function () { b[m] = 'O'; turn = 'X'; check(); }, 250);
    }
  }
  function check() {
    var w = winner(b); draw();
    if (!w) { msg.textContent = turn + ' to play'; return; }
    done = true;
    if (w === 'd') { wins.d++; msg.textContent = 'It\'s a draw!'; } else { wins[w.toLowerCase()]++; msg.textContent = (w === 'X' ? '❌' : '⭕') + ' ' + w + ' wins!'; }
    KP.store.set('ttt', wins); draw();
  }
  function draw() {
    grid.innerHTML = '';
    b.forEach(function (c, i) { grid.appendChild(h('button', { type: 'button', 'aria-label': 'Square ' + (i + 1), style: { aspectRatio: '1', fontSize: '3rem', fontWeight: 800, border: 0, borderRadius: '14px', background: '#f7f5f0', color: c === 'X' ? '#0e7c86' : '#e3a857', cursor: 'pointer' }, text: c, onclick: function () { play(i); } })); });
    sc.textContent = 'X wins: ' + wins.x + ' · O wins: ' + wins.o + ' · Draws: ' + wins.d;
  }
  mode.addEventListener('change', start);
  root.appendChild(h('div', { class: 'kp-game-wrap' }, [KP.field('Mode', mode), grid, msg, KP.btn('New game', start), sc]));
  start();
});
