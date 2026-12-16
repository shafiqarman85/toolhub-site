KP.mount(function (root) {
  var h = KP.h, SETS = { Travel: ['PASSPORT', 'TICKET', 'HOTEL', 'BEACH', 'MOUNTAIN', 'MAP', 'TRAIN', 'VISA', 'CAMERA', 'ISLAND'], Animals: ['TIGER', 'ZEBRA', 'PANDA', 'EAGLE', 'SHARK', 'CAMEL', 'HORSE', 'RABBIT', 'MONKEY', 'WHALE'], Food: ['MANGO', 'RICE', 'BREAD', 'HONEY', 'APPLE', 'PIZZA', 'SALAD', 'BANANA', 'CHEESE', 'LEMON'], Space: ['PLANET', 'COMET', 'GALAXY', 'ORBIT', 'ROCKET', 'MOON', 'STAR', 'METEOR', 'SATURN', 'NEBULA'] };
  var cat = KP.select(Object.keys(SETS)), N = 12, g, words, found, sel = [], down = false, board = h('div', { class: 'kp-ws' }), list = h('div', { class: 'kp-ws-list' }), info = h('p', { style: { fontWeight: 700 } }), t0, timer;
  var D = [[0, 1], [1, 0], [1, 1], [-1, 1], [0, -1], [-1, 0], [-1, -1], [1, -1]];
  function make() {
    words = SETS[cat.value].slice(); found = {};
    for (var tries = 0; tries < 50; tries++) {
      g = Array.from({ length: N * N }, function () { return ''; }); var ok = true;
      for (var w = 0; w < words.length && ok; w++) { var W = words[w], placed = false;
        for (var a = 0; a < 200 && !placed; a++) { var d = D[Math.floor(Math.random() * 8)], r = Math.floor(Math.random() * N), c = Math.floor(Math.random() * N), fits = true;
          for (var k = 0; k < W.length; k++) { var rr = r + d[0] * k, cc = c + d[1] * k; if (rr < 0 || rr >= N || cc < 0 || cc >= N || (g[rr * N + cc] && g[rr * N + cc] !== W[k])) { fits = false; break; } }
          if (fits) { for (k = 0; k < W.length; k++) g[(r + d[0] * k) * N + c + d[1] * k] = W[k]; placed = true; } }
        if (!placed) ok = false; }
      if (ok) break; }
    for (var i = 0; i < g.length; i++) if (!g[i]) g[i] = 'ABCDEFGHIJKLMNOPRSTUVWY'[Math.floor(Math.random() * 23)];
    clearInterval(timer); t0 = Date.now(); timer = setInterval(stat, 1000); draw(); stat();
  }
  function stat() { var n = Object.keys(found).length, s = Math.floor((Date.now() - t0) / 1000); info.textContent = n === words.length ? '🎉 All ' + n + ' words found in ' + Math.floor(s / 60) + 'm ' + s % 60 + 's!' : n + ' of ' + words.length + ' found · ' + Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); if (n === words.length) clearInterval(timer); }
  function line(a, b) { var r1 = Math.floor(a / N), c1 = a % N, r2 = Math.floor(b / N), c2 = b % N, dr = Math.sign(r2 - r1), dc = Math.sign(c2 - c1), len = Math.max(Math.abs(r2 - r1), Math.abs(c2 - c1));
    if (!(r1 === r2 || c1 === c2 || Math.abs(r2 - r1) === Math.abs(c2 - c1))) return [a]; var out = []; for (var k = 0; k <= len; k++) out.push((r1 + dr * k) * N + c1 + dc * k); return out; }
  var start = -1, cells = [];
  function paint() { cells.forEach(function (el, i) { el.classList.toggle('sel', sel.indexOf(i) >= 0); }); }
  function draw() {
    board.innerHTML = ''; board.style.gridTemplateColumns = 'repeat(' + N + ',1fr)'; cells = [];
    g.forEach(function (L, i) { var el = h('div', { class: 'kp-ws-c', text: L, 'data-i': i }); cells.push(el); board.appendChild(el); });
    Object.keys(found).forEach(function (w) { found[w].forEach(function (i) { cells[i].classList.add('found'); }); });
    list.innerHTML = ''; words.forEach(function (w) { list.appendChild(h('span', { class: found[w] ? 'done' : '', text: w })); });
  }
  function cellAt(e) { var p = e.touches ? e.touches[0] : e, el = document.elementFromPoint(p.clientX, p.clientY); return el && el.classList.contains('kp-ws-c') ? +el.getAttribute('data-i') : -1; }
  function finish() { if (!down) return; down = false; var s = sel.map(function (i) { return g[i]; }).join(''), r = s.split('').reverse().join('');
    words.forEach(function (w) { if (!found[w] && (w === s || w === r)) { found[w] = sel.slice(); } }); sel = []; draw(); stat(); }
  board.addEventListener('pointerdown', function (e) { var i = cellAt(e); if (i < 0) return; down = true; start = i; sel = [i]; paint(); board.setPointerCapture && board.setPointerCapture(e.pointerId); });
  board.addEventListener('pointermove', function (e) { if (!down) return; var i = cellAt(e); if (i >= 0) { sel = line(start, i); paint(); } });
  board.addEventListener('pointerup', finish); board.addEventListener('pointercancel', finish);
  cat.addEventListener('change', make);
  root.appendChild(h('div', { class: 'kp-game-wrap' }, [KP.row([KP.field('Topic', cat), KP.btn('New puzzle', make)]), info, board, list, h('p', { class: 'kp-note', text: 'Drag across a word in any direction, even backwards or diagonally.' })]));
  make();
});
