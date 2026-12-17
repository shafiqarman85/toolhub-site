KP.mount(function (root) {
  var h = KP.h;
  var WORDS = {
    easy: 'cat dog sun map cup red sea fox hat pen box key egg ant bus car jam owl pig tea toy van web zip bag bed cow day fan fun gum ice joy kit leg mud net oak pop rat sky tin win yes zoo arm ball bird cake fish frog game hill kite lamp leaf milk moon nest park rain ring rose sand ship star tree wave wind book door farm gift home lake road shoe song time'.split(' '),
    mid: 'apple beach bread chair cloud dance dream earth field flame grape heart house juice light lemon magic music night ocean paper peace piano plant queen river robot smile snake space stone storm sugar table tiger train water whale world yellow zebra basket bottle bridge butter candle castle circle cookie dragon flower forest garden island jacket kitten ladder market mirror monkey orange pencil pepper planet pocket rabbit rocket saddle silver spring summer ticket tomato turtle window winter'.split(' '),
    hard: 'adventure astronaut beautiful butterfly calendar chocolate dinosaur education elephant equation fantastic festival friendship generator happiness important invisible keyboard knowledge landscape lightning marathon mountain necessary notebook organize paragraph passenger pineapple question remember sandwich scientist signature strawberry telephone temperature together tomorrow umbrella universe vacation vegetable waterfall wonderful yesterday algorithm beginning challenge community discovery excellent geography hurricane interview journalism microphone navigation orchestra parachute quarantine restaurant satellite technology vocabulary'.split(' ')
  };
  var area = h('div', { class: 'kp-tg-area' }), inp = KP.input({ autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', placeholder: 'Type a falling word…', 'aria-label': 'Type the falling words', class: 'kp-in kp-tg-in' });
  var hud = h('div', { class: 'kp-tg-hud' }), lvlSel = KP.select([['easy', 'Easy words'], ['mid', 'Medium words'], ['hard', 'Long words'], ['mix', 'Mixed']]); lvlSel.value = 'mid';
  var best = KP.store.get('tg-best', 0), drops = [], score, lives, level, typed, chars, t0, spawnT, raf, running = false, last;
  var overlay = h('div', { class: 'kp-tg-ov' });
  area.appendChild(overlay);
  function pick() {
    var k = lvlSel.value === 'mix' ? (level < 3 ? 'easy' : level < 6 ? 'mid' : 'hard') : lvlSel.value, L = WORDS[k], w;
    do { w = L[Math.floor(Math.random() * L.length)]; } while (drops.some(function (d) { return d.w[0] === w[0]; }) && Math.random() < 0.85);
    return w;
  }
  function spawn() {
    var w = pick(), el = h('div', { class: 'kp-tg-w' }, [h('b'), h('span', { text: w })]), aw = area.clientWidth;
    area.appendChild(el); var ew = el.offsetWidth; el.style.left = Math.max(4, Math.random() * (aw - ew - 8)) + 'px';
    drops.push({ w: w, el: el, y: -30, v: 26 + level * 7 + Math.random() * 12 });
  }
  function hudDraw() {
    var mins = (performance.now() - t0) / 60000, wpm = mins > 0.05 ? Math.round(chars / 5 / mins) : 0;
    hud.innerHTML = '';
    [['Score', score], ['Level', level], ['Lives', '❤'.repeat(Math.max(0, lives)) || '0'], ['WPM', wpm], ['Best', best]].forEach(function (x) { hud.appendChild(h('div', {}, [h('span', { text: x[0] }), h('b', { text: String(x[1]) })])); });
  }
  function target() {
    var v = inp.value.trim().toLowerCase(), t = null;
    drops.forEach(function (d) { var b = d.el.firstChild, s = d.el.lastChild, ok = v && d.w.indexOf(v) === 0; if (ok && (!t || d.y > t.y)) t = d; b.textContent = ''; s.textContent = d.w; d.el.classList.remove('on'); });
    if (t) { t.el.classList.add('on'); t.el.firstChild.textContent = t.w.slice(0, v.length); t.el.lastChild.textContent = t.w.slice(v.length); }
    return t;
  }
  function hit(d) {
    score += d.w.length * 10 + level * 5; typed++; chars += d.w.length + 1;
    d.el.classList.add('pop'); setTimeout(function () { d.el.remove(); }, 250);
    drops.splice(drops.indexOf(d), 1);
    if (typed % 10 === 0) { level++; flash('Level ' + level + '!'); }
    if (score > best) { best = score; KP.store.set('tg-best', best); }
  }
  function flash(t) { var f = h('div', { class: 'kp-tg-flash', text: t }); area.appendChild(f); setTimeout(function () { f.remove(); }, 900); }
  function loop(now) {
    if (!running) return;
    var dt = Math.min(0.05, (now - last) / 1000); last = now;
    spawnT -= dt; if (spawnT <= 0) { spawn(); spawnT = Math.max(0.7, 2.4 - level * 0.18); }
    var H = area.clientHeight - 24;
    for (var i = drops.length - 1; i >= 0; i--) {
      var d = drops[i]; d.y += d.v * dt; d.el.style.transform = 'translateY(' + d.y + 'px)';
      if (d.y > H) { d.el.remove(); drops.splice(i, 1); lives--; area.classList.add('hurt'); setTimeout(function () { area.classList.remove('hurt'); }, 200); if (lives <= 0) return end(); }
    }
    hudDraw(); raf = requestAnimationFrame(loop);
  }
  function start() {
    drops.forEach(function (d) { d.el.remove(); }); drops = []; score = 0; lives = 5; level = 1; typed = 0; chars = 0; spawnT = 0.3;
    overlay.style.display = 'none'; running = true; t0 = last = performance.now(); inp.value = ''; inp.disabled = false; inp.focus(); raf = requestAnimationFrame(loop);
  }
  function end() {
    running = false; cancelAnimationFrame(raf); hudDraw(); inp.disabled = true;
    var mins = (performance.now() - t0) / 60000, wpm = mins > 0 ? Math.round(chars / 5 / mins) : 0;
    showOv('Game over', 'Score ' + score + ' · ' + typed + ' words · ' + wpm + ' WPM' + (score >= best && score > 0 ? ' · New best!' : ''), 'Play again');
  }
  function showOv(t, s, b) { overlay.innerHTML = ''; overlay.appendChild(h('h2', { text: t })); overlay.appendChild(h('p', { text: s })); overlay.appendChild(KP.btn(b, start)); overlay.style.display = ''; }
  inp.addEventListener('input', function () {
    if (!running) return;
    var raw = inp.value, done = /[\s]$/.test(raw), t = target();
    if (t && inp.value.trim().toLowerCase() === t.w) { hit(t); inp.value = ''; target(); return; }
    if (done) { inp.value = ''; target(); }
  });
  inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); inp.value = ''; target(); } if (e.key === 'Escape' && running) { running = false; showOv('Paused', 'Take a breath.', 'Restart'); } });
  document.addEventListener('visibilitychange', function () { if (document.hidden && running) { running = false; cancelAnimationFrame(raf); showOv('Paused', 'Score ' + score + '. The game pauses when you leave the tab.', 'Start again'); } });
  root.appendChild(KP.row([KP.field('Words', lvlSel), KP.btn('▶ Start', start)]));
  root.appendChild(hud); root.appendChild(area); root.appendChild(inp);
  root.appendChild(h('p', { class: 'kp-note', text: 'Type each falling word before it reaches the ground. You do not need to press Enter – the word bursts as soon as it is spelled right. Every 10 words the rain gets faster.' }));
  score = 0; lives = 5; level = 1; t0 = performance.now(); chars = 0; hudDraw(); inp.disabled = true;
  showOv('Word Rain', 'Type the words before they hit the ground. You have 5 lives.', '▶ Start');
});
