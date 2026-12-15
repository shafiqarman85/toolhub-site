KP.mount(function (root) {
  var h = KP.h, sol, puz, cur, given, selI = -1, notes = false, notesArr, mistakes = 0, t0, timer;
  var lvl = KP.select([['easy', 'Easy'], ['medium', 'Medium'], ['hard', 'Hard']]); lvl.value = KP.store.get('sdk:lvl', 'easy');
  var grid = h('div', { class: 'kp-sdk' }), msg = h('p', { class: 'kp-note' }), clock = h('b'), pad = h('div', { class: 'kp-sdk-pad' }), nb = KP.btn('✏️ Notes: off', function () { notes = !notes; nb.textContent = '✏️ Notes: ' + (notes ? 'on' : 'off'); }, 'ghost');
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function ok(g, i, v) { var r = Math.floor(i / 9), c = i % 9, br = r - r % 3, bc = c - c % 3; for (var k = 0; k < 9; k++) { if (g[r * 9 + k] === v || g[k * 9 + c] === v || g[(br + Math.floor(k / 3)) * 9 + bc + k % 3] === v) return false; } return true; }
  function fill(g) { var i = g.indexOf(0); if (i < 0) return true; var ns = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]); for (var k = 0; k < 9; k++) { if (ok(g, i, ns[k])) { g[i] = ns[k]; if (fill(g)) return true; g[i] = 0; } } return false; }
  function count(g, lim) { var i = g.indexOf(0); if (i < 0) return 1; var n = 0; for (var v = 1; v <= 9 && n < lim; v++) { if (ok(g, i, v)) { g[i] = v; n += count(g, lim - n); g[i] = 0; } } return n; }
  function make() {
    sol = new Array(81).fill(0); fill(sol); puz = sol.slice();
    var target = { easy: 40, medium: 49, hard: 55 }[lvl.value], removed = 0;
    shuffle(Array.from({ length: 81 }, function (_, i) { return i; })).forEach(function (i) { if (removed >= target) return; var v = puz[i]; puz[i] = 0; if (count(puz.slice(), 2) !== 1) puz[i] = v; else removed++; });
    cur = puz.slice(); given = puz.map(function (v) { return v > 0; }); notesArr = Array.from({ length: 81 }, function () { return []; }); mistakes = 0; selI = -1;
    KP.store.set('sdk:lvl', lvl.value); clearInterval(timer); t0 = Date.now(); timer = setInterval(tickT, 1000); tickT(); draw(); msg.textContent = 'Tap a square, then a number.';
  }
  function tickT() { var s = Math.floor((Date.now() - t0) / 1000); clock.textContent = '⏱ ' + Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0') + '   ✖ ' + mistakes; }
  function draw() {
    grid.innerHTML = ''; var sv = selI >= 0 ? cur[selI] : 0;
    cur.forEach(function (v, i) {
      var r = Math.floor(i / 9), c = i % 9, same = selI >= 0 && (Math.floor(selI / 9) === r || selI % 9 === c || (Math.floor(r / 3) === Math.floor(selI / 27) && Math.floor(c / 3) === Math.floor((selI % 9) / 3)));
      var cls = 'kp-sdk-c' + (given[i] ? ' g' : '') + (i === selI ? ' sel' : same ? ' rel' : '') + (v && sv && v === sv ? ' same' : '') + (v && !given[i] && v !== sol[i] ? ' bad' : '') + (c % 3 === 2 && c < 8 ? ' br' : '') + (r % 3 === 2 && r < 8 ? ' bb' : '');
      var cell = h('button', { type: 'button', class: cls, 'aria-label': 'Row ' + (r + 1) + ' column ' + (c + 1), onclick: function () { selI = i; draw(); } });
      if (v) cell.textContent = v; else if (notesArr[i].length) cell.appendChild(h('span', { class: 'kp-sdk-n', text: notesArr[i].sort().join('') }));
      grid.appendChild(cell);
    });
  }
  function put(v) {
    if (selI < 0 || given[selI]) return;
    if (notes && v) { var a = notesArr[selI], k = a.indexOf(v); if (k >= 0) a.splice(k, 1); else a.push(v); draw(); return; }
    cur[selI] = v; notesArr[selI] = [];
    if (v && v !== sol[selI]) { mistakes++; tickT(); }
    draw(); checkWin();
  }
  function checkWin() {
    if (cur.join() === sol.join()) { clearInterval(timer); var s = Math.floor((Date.now() - t0) / 1000), bk = 'sdk:best:' + lvl.value, best = KP.store.get(bk, 0); if (!best || s < best) KP.store.set(bk, s); msg.textContent = '🎉 Solved in ' + Math.floor(s / 60) + 'm ' + (s % 60) + 's! Best: ' + Math.floor(KP.store.get(bk) / 60) + 'm ' + KP.store.get(bk) % 60 + 's'; }
  }
  for (var n = 1; n <= 9; n++) (function (n) { pad.appendChild(KP.btn(String(n), function () { put(n); })); })(n);
  pad.appendChild(KP.btn('⌫', function () { put(0); }, 'ghost'));
  document.addEventListener('keydown', function (e) {
    if (!grid.isConnected || selI < 0 || /input|select|textarea/i.test(e.target.tagName)) return;
    if (/^[1-9]$/.test(e.key)) put(+e.key); else if (e.key === 'Backspace' || e.key === 'Delete' || e.key === '0') put(0);
    else if (e.key.indexOf('Arrow') === 0) { e.preventDefault(); var d = { ArrowUp: -9, ArrowDown: 9, ArrowLeft: -1, ArrowRight: 1 }[e.key]; selI = (selI + d + 81) % 81; draw(); }
  });
  root.appendChild(h('div', { class: 'kp-game-wrap' }, [KP.row([KP.field('Level', lvl), KP.btn('New puzzle', make), nb, KP.btn('Hint', function () { var e = []; cur.forEach(function (v, i) { if (v !== sol[i]) e.push(i); }); if (!e.length) return; var i = selI >= 0 && cur[selI] !== sol[selI] ? selI : e[Math.floor(Math.random() * e.length)]; selI = i; cur[i] = sol[i]; given[i] = true; draw(); checkWin(); }, 'ghost')]), clock, grid, pad, msg]));
  lvl.addEventListener('change', make); make();
});
