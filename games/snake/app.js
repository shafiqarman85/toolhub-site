KP.mount(function (root) {
  var h = KP.h, S = 20, cell, cv = h('canvas', { width: 400, height: 400, style: { background: '#0f2a3d', width: 'min(92vw,400px)', touchAction: 'none' } }), x = cv.getContext('2d');
  var sEl = h('span'), bEl = h('span'), msg = h('p', { style: { fontWeight: 700 } }), best = KP.store.get('snake-best', 0);
  var snake, dir, next, food, score, timer, speed, running = false;
  cell = 400 / S;
  function place() { do { food = [Math.floor(Math.random() * S), Math.floor(Math.random() * S)]; } while (snake.some(function (p) { return p[0] === food[0] && p[1] === food[1]; })); }
  function start() {
    snake = [[10, 10], [9, 10], [8, 10]]; dir = [1, 0]; next = dir; score = 0; speed = 140; place(); msg.textContent = ''; running = true;
    clearInterval(timer); timer = setInterval(tick, speed); draw();
  }
  function tick() {
    dir = next;
    var head = [snake[0][0] + dir[0], snake[0][1] + dir[1]];
    if (head[0] < 0 || head[1] < 0 || head[0] >= S || head[1] >= S || snake.some(function (p) { return p[0] === head[0] && p[1] === head[1]; })) {
      clearInterval(timer); running = false; msg.textContent = 'Game over! Score ' + score + '. Press Start to play again.';
      if (score > best) { best = score; KP.store.set('snake-best', best); } draw(); return;
    }
    snake.unshift(head);
    if (head[0] === food[0] && head[1] === food[1]) { score++; place(); if (speed > 60) { speed -= 4; clearInterval(timer); timer = setInterval(tick, speed); } } else snake.pop();
    draw();
  }
  function draw() {
    x.fillStyle = '#0f2a3d'; x.fillRect(0, 0, 400, 400);
    x.fillStyle = '#e3a857'; x.beginPath(); x.arc(food[0] * cell + cell / 2, food[1] * cell + cell / 2, cell / 2.4, 0, 7); x.fill();
    snake.forEach(function (p, i) { x.fillStyle = i ? '#5fd3c8' : '#f7f5f0'; x.fillRect(p[0] * cell + 1, p[1] * cell + 1, cell - 2, cell - 2); });
    sEl.textContent = 'Score: ' + score; bEl.textContent = 'Best: ' + best;
  }
  function turn(d) { if (d[0] === -dir[0] && d[1] === -dir[1]) return; next = d; if (!running) start(); }
  var D = { L: [-1, 0], R: [1, 0], U: [0, -1], Dn: [0, 1] };
  document.addEventListener('keydown', function (e) {
    var k = { ArrowLeft: 'L', ArrowRight: 'R', ArrowUp: 'U', ArrowDown: 'Dn', a: 'L', d: 'R', w: 'U', s: 'Dn' }[e.key];
    if (k && root.isConnected) { e.preventDefault(); turn(D[k]); }
  });
  var sx, sy;
  cv.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  cv.addEventListener('touchend', function (e) { var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; if (Math.max(Math.abs(dx), Math.abs(dy)) < 20) return; turn(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? D.R : D.L) : (dy > 0 ? D.Dn : D.U)); });
  var pad = h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(3,56px)', gap: '6px' } });
  [['', null], ['▲', 'U'], ['', null], ['◀', 'L'], ['▼', 'Dn'], ['▶', 'R']].forEach(function (b) { pad.appendChild(b[1] ? KP.btn(b[0], function () { turn(D[b[1]]); }, 'ghost') : h('span')); });
  snake = [[10, 10], [9, 10], [8, 10]]; dir = [1, 0]; score = 0; food = [15, 10];
  root.appendChild(h('div', { class: 'kp-game-wrap kp-game' }, [h('div', { class: 'kp-score' }, [sEl, bEl]), cv, msg, KP.btn('Start', start), pad, h('small', { text: 'Arrow keys, WASD, swipe, or the buttons.' })]));
  draw();
});
