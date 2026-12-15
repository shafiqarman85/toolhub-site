KP.mount(function (root) {
  var h = KP.h;
  var lvl = KP.select([['9,9,10', 'Beginner 9×9, 10 mines'], ['12,12,24', 'Easy 12×12, 24 mines'], ['16,16,40', 'Intermediate 16×16, 40 mines']]);
  var flagMode = h('input', { type: 'checkbox' });
  var grid = h('div'), info = h('p', { style: { fontWeight: 700 } });
  var W, H, M, cells, first, over, flags, opened, t0, timer;
  function nb(i) { var x = i % W, y = (i / W) | 0, r = []; for (var dy = -1; dy <= 1; dy++) for (var dx = -1; dx <= 1; dx++) { if (!dx && !dy) continue; var nx = x + dx, ny = y + dy; if (nx >= 0 && ny >= 0 && nx < W && ny < H) r.push(ny * W + nx); } return r; }
  function start() {
    var p = lvl.value.split(',').map(Number); W = p[0]; H = p[1]; M = p[2];
    cells = []; for (var i = 0; i < W * H; i++) cells.push({ m: false, n: 0, o: false, f: false });
    first = true; over = false; flags = 0; opened = 0; t0 = 0; clearInterval(timer);
    grid.style.cssText = 'display:grid;gap:2px;width:min(94vw,' + (W * 34) + 'px);grid-template-columns:repeat(' + W + ',1fr);touch-action:manipulation';
    info.textContent = '💣 ' + M + ' mines · tap to open'; draw();
  }
  function plant(safe) {
    var avoid = nb(safe).concat([safe]), n = 0;
    while (n < M) { var r = Math.floor(Math.random() * W * H); if (!cells[r].m && avoid.indexOf(r) < 0) { cells[r].m = true; n++; } }
    cells.forEach(function (c, i) { c.n = nb(i).filter(function (j) { return cells[j].m; }).length; });
  }
  function open(i) {
    var c = cells[i]; if (c.o || c.f) return;
    c.o = true; opened++;
    if (c.m) { over = true; clearInterval(timer); cells.forEach(function (d) { if (d.m) d.o = true; }); info.textContent = '💥 Boom! Press New game to try again.'; return; }
    if (!c.n) nb(i).forEach(open);
  }
  function click(i, flag) {
    if (over) return; var c = cells[i];
    if (flag || flagMode.checked) { if (!c.o) { c.f = !c.f; flags += c.f ? 1 : -1; } }
    else {
      if (first) { plant(i); first = false; t0 = Date.now(); timer = setInterval(status, 1000); }
      if (c.o && c.n) { var f = nb(i).filter(function (j) { return cells[j].f; }).length; if (f === c.n) nb(i).forEach(open); }
      else open(i);
      if (!over && opened === W * H - M) { over = true; clearInterval(timer); info.textContent = '🎉 You cleared the field in ' + Math.round((Date.now() - t0) / 1000) + ' seconds!'; }
    }
    if (!over) status(); draw();
  }
  function status() { info.textContent = '💣 ' + (M - flags) + ' left' + (t0 ? ' · ⏱ ' + Math.round((Date.now() - t0) / 1000) + 's' : ''); }
  var COL = ['', '#1d4ed8', '#15803d', '#b91c1c', '#6d28d9', '#a16207', '#0e7490', '#111', '#666'];
  function draw() {
    grid.innerHTML = '';
    cells.forEach(function (c, i) {
      var t = c.o ? (c.m ? '💣' : c.n || '') : c.f ? '🚩' : '';
      var b = h('button', { type: 'button', style: { aspectRatio: '1', border: 0, borderRadius: '4px', fontWeight: 800, fontSize: W > 12 ? '.8rem' : '1rem', padding: 0, cursor: 'pointer', color: COL[c.n] || '#111', background: c.o ? (c.m ? '#fca5a5' : '#f7f5f0') : '#9fb8c4' }, text: String(t) });
      b.addEventListener('click', function () { click(i, false); });
      b.addEventListener('contextmenu', function (e) { e.preventDefault(); click(i, true); });
      var lp; b.addEventListener('touchstart', function () { lp = setTimeout(function () { lp = 'done'; click(i, true); }, 450); }, { passive: true });
      b.addEventListener('touchend', function (e) { if (lp === 'done') e.preventDefault(); else clearTimeout(lp); });
      grid.appendChild(b);
    });
  }
  lvl.addEventListener('change', start);
  root.appendChild(h('div', { class: 'kp-game-wrap' }, [KP.row([KP.field('Level', lvl), h('label', {}, [flagMode, ' 🚩 Flag mode'])]), info, grid, KP.btn('New game', start), h('small', { text: 'Right-click or long-press to place a flag. Tap a number to open its neighbours when the flags around it are set.' })]));
  start();
});
