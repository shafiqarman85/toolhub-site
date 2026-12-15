KP.mount(function (root) {
  var h = KP.h, cfg = KP.store.get('pomo', { work: 25, short: 5, long: 15, every: 4 }), st = { mode: 'work', left: cfg.work * 60, run: false, done: 0 }, timer, end;
  var clock = h('div', { class: 'kp-clock' }), label = h('div', { class: 'kp-big' }), count = h('p', { class: 'kp-note' }), title0 = document.title;
  var names = { work: '🍅 Focus', short: '☕ Short break', long: '🌿 Long break' };
  var wI = KP.input({ type: 'number', value: cfg.work, min: 1 }), sI = KP.input({ type: 'number', value: cfg.short, min: 1 }), lI = KP.input({ type: 'number', value: cfg.long, min: 1 }), eI = KP.input({ type: 'number', value: cfg.every, min: 2 });
  function beep() { try { var a = new (window.AudioContext || window.webkitAudioContext)(), o = a.createOscillator(), g = a.createGain(); o.frequency.value = 660; o.connect(g); g.connect(a.destination); g.gain.setValueAtTime(.3, a.currentTime); g.gain.exponentialRampToValueAtTime(.001, a.currentTime + 1.2); o.start(); o.stop(a.currentTime + 1.2); } catch (e) {} }
  function show() { var m = Math.floor(st.left / 60), s = st.left % 60, t = String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0'); clock.textContent = t; label.textContent = names[st.mode]; count.textContent = st.done + ' focus sessions done today'; document.title = st.run ? t + ' · ' + names[st.mode] : title0; }
  function next() { if (st.mode === 'work') { st.done++; st.mode = st.done % cfg.every === 0 ? 'long' : 'short'; } else st.mode = 'work'; st.left = cfg[st.mode] * 60; beep(); }
  function tick() { st.left = Math.max(0, Math.round((end - Date.now()) / 1000)); if (st.left <= 0) { next(); end = Date.now() + st.left * 1000; } show(); }
  var go = KP.btn('Start', function () { if (st.run) { st.run = false; clearInterval(timer); go.textContent = 'Start'; } else { st.run = true; end = Date.now() + st.left * 1000; timer = setInterval(tick, 250); go.textContent = 'Pause'; } show(); });
  function save() { cfg = { work: +wI.value || 25, short: +sI.value || 5, long: +lI.value || 15, every: +eI.value || 4 }; KP.store.set('pomo', cfg); if (!st.run) { st.left = cfg[st.mode] * 60; show(); } }
  [wI, sI, lI, eI].forEach(function (e) { e.addEventListener('change', save); });
  root.appendChild(KP.card([label, clock, KP.row([go, KP.btn('Skip', function () { next(); end = Date.now() + st.left * 1000; show(); }, 'ghost'), KP.btn('Reset', function () { st.run = false; clearInterval(timer); go.textContent = 'Start'; st.mode = 'work'; st.left = cfg.work * 60; show(); }, 'ghost')]), count,
    KP.row([KP.field('Focus (min)', wI), KP.field('Short break', sI), KP.field('Long break', lI), KP.field('Long break every', eI)])]));
  show();
});
