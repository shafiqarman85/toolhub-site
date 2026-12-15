KP.mount(function (root) {
  var h = KP.h;
  var EM = ['🐘', '🦁', '🐢', '🦋', '🐙', '🦉', '🐬', '🦒', '🍉', '🍋', '🌵', '🚀', '⚽', '🎈', '🌙', '⭐', '🍄', '🎸'];
  var size = KP.select([['12', 'Easy (6 pairs)'], ['16', 'Normal (8 pairs)'], ['24', 'Hard (12 pairs)'], ['36', 'Expert (18 pairs)']]); size.value = '16';
  var grid = h('div'), info = h('p', { style: { fontWeight: 700 } }), cards, open, lock, moves, found, t0, timer;
  function start() {
    var n = +size.value, cols = n === 12 ? 4 : n === 16 ? 4 : 6, pick = EM.slice().sort(function () { return Math.random() - 0.5; }).slice(0, n / 2);
    cards = pick.concat(pick).sort(function () { return Math.random() - 0.5; }).map(function (e) { return { e: e, up: false, ok: false }; });
    open = []; lock = false; moves = 0; found = 0; t0 = 0; clearInterval(timer);
    grid.style.cssText = 'display:grid;gap:8px;width:min(92vw,' + (cols * 80) + 'px);grid-template-columns:repeat(' + cols + ',1fr)';
    draw(); info.textContent = 'Find all the matching pairs.';
  }
  function draw() {
    grid.innerHTML = '';
    cards.forEach(function (c, i) {
      grid.appendChild(h('button', { type: 'button', 'aria-label': c.up || c.ok ? c.e : 'Hidden card', style: { aspectRatio: '1', fontSize: '2rem', border: 0, borderRadius: '12px', cursor: 'pointer', background: c.ok ? '#d6f0ee' : c.up ? '#fff' : 'linear-gradient(135deg,#0e7c86,#0f2a3d)', boxShadow: '0 2px 6px rgba(0,0,0,.12)' }, text: c.up || c.ok ? c.e : '', onclick: function () { flip(i); } }));
    });
  }
  function flip(i) {
    var c = cards[i]; if (lock || c.up || c.ok) return;
    if (!t0) { t0 = Date.now(); timer = setInterval(function () { info.textContent = 'Moves: ' + moves + ' · Time: ' + Math.round((Date.now() - t0) / 1000) + 's'; }, 500); }
    c.up = true; open.push(i); draw();
    if (open.length < 2) return;
    moves++; var a = cards[open[0]], b = cards[open[1]];
    if (a.e === b.e) { a.ok = b.ok = true; found++; open = []; draw(); if (found === cards.length / 2) { clearInterval(timer); var s = Math.round((Date.now() - t0) / 1000), k = 'mm-best-' + size.value, best = KP.store.get(k, null); if (!best || moves < best) KP.store.set(k, moves); info.textContent = '🎉 Done in ' + moves + ' moves and ' + s + ' seconds!' + (best ? ' Best: ' + Math.min(best, moves) + ' moves.' : ''); } }
    else { lock = true; setTimeout(function () { a.up = b.up = false; open = []; lock = false; draw(); }, 750); }
  }
  size.addEventListener('change', start);
  root.appendChild(h('div', { class: 'kp-game-wrap' }, [KP.field('Level', size), info, grid, KP.btn('New game', start)]));
  start();
});
