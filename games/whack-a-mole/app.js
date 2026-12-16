KP.mount(function (root) {
  var h = KP.h, grid = h('div', { class: 'kp-mole-grid' }), info = h('p', { style: { fontWeight: 700, fontSize: '1.15rem' } }), holes = [], score = 0, time = 0, timer, pop, best = KP.store.get('mole:best', 0), playing = false;
  for (var i = 0; i < 9; i++) (function (i) { var m = h('button', { type: 'button', class: 'kp-mole', 'aria-label': 'Hole ' + (i + 1) }, [h('span', { text: '🐹' })]); m.addEventListener('pointerdown', function () { if (m.classList.contains('up')) { m.classList.remove('up'); m.classList.add('hit'); score++; setTimeout(function () { m.classList.remove('hit'); }, 200); show(); } }); holes.push(m); grid.appendChild(m); })(i);
  function show() { info.textContent = playing ? 'Score ' + score + ' · ' + time + 's left' : 'Score ' + score + ' · Best ' + best; }
  function up() { if (!playing) return; var m = holes[Math.floor(Math.random() * 9)]; if (m.classList.contains('up')) return up(); m.classList.add('up'); var stay = Math.max(450, 1100 - score * 15); setTimeout(function () { m.classList.remove('up'); }, stay); pop = setTimeout(up, Math.max(350, 800 - score * 12)); }
  function start() { clearInterval(timer); clearTimeout(pop); score = 0; time = 30; playing = true; show(); up(); timer = setInterval(function () { time--; if (time <= 0) { playing = false; clearInterval(timer); clearTimeout(pop); holes.forEach(function (m) { m.classList.remove('up'); }); if (score > best) { best = score; KP.store.set('mole:best', best); } info.textContent = 'Time up! Score ' + score + ' · Best ' + best; } else show(); }, 1000); }
  root.appendChild(h('div', { class: 'kp-game-wrap' }, [KP.btn('Start (30 seconds)', start), info, grid]));
  show();
});
