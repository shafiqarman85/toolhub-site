KP.mount(function (root) {
  var h = KP.h;
  function beep() { try { var a = new (window.AudioContext || window.webkitAudioContext)(); [0, .35, .7].forEach(function (t) { var o = a.createOscillator(), g = a.createGain(); o.frequency.value = 880; o.connect(g); g.connect(a.destination); g.gain.setValueAtTime(.3, a.currentTime + t); g.gain.exponentialRampToValueAtTime(.001, a.currentTime + t + .3); o.start(a.currentTime + t); o.stop(a.currentTime + t + .3); }); } catch (e) {} }
  function f(ms, cs) { ms = Math.max(0, ms); var hh = Math.floor(ms / 3600000), mm = Math.floor(ms / 60000) % 60, ss = Math.floor(ms / 1000) % 60, c = Math.floor(ms / 10) % 100; return (hh ? hh + ':' : '') + String(mm).padStart(2, '0') + ':' + String(ss).padStart(2, '0') + (cs ? '.' + String(c).padStart(2, '0') : ''); }
  // Stopwatch
  var sw = h('div', { class: 'kp-clock', text: '00:00.00' }), laps = h('ol', { class: 'kp-files' }), t0 = 0, acc = 0, run = false, raf;
  function tick() { sw.textContent = f(acc + (run ? performance.now() - t0 : 0), true); if (run) raf = requestAnimationFrame(tick); }
  var ss = KP.btn('Start', function () { if (run) { acc += performance.now() - t0; run = false; ss.textContent = 'Start'; } else { t0 = performance.now(); run = true; ss.textContent = 'Pause'; tick(); } });
  var lap = KP.btn('Lap', function () { if (run || acc) laps.insertBefore(h('li', { text: sw.textContent }), laps.firstChild); }, 'ghost');
  var rs = KP.btn('Reset', function () { run = false; acc = 0; ss.textContent = 'Start'; laps.innerHTML = ''; tick(); }, 'ghost');
  root.appendChild(KP.card([h('b', { text: 'Stopwatch' }), sw, KP.row([ss, lap, rs]), laps]));
  // Countdown
  var hI = KP.input({ type: 'number', min: 0, value: 0 }), mI = KP.input({ type: 'number', min: 0, value: 5 }), sI = KP.input({ type: 'number', min: 0, value: 0 });
  var cd = h('div', { class: 'kp-clock', text: '05:00' }), end = 0, left = 300000, crun = false, timer;
  function ctick() { var l = crun ? end - Date.now() : left; cd.textContent = f(l + 999); if (crun && l <= 0) { crun = false; clearInterval(timer); cs.textContent = 'Start'; left = 0; cd.textContent = '00:00'; cd.classList.add('kp-done'); beep(); document.title = '⏰ Time is up!'; } }
  function setFromInputs() { left = ((+hI.value || 0) * 3600 + (+mI.value || 0) * 60 + (+sI.value || 0)) * 1000; cd.classList.remove('kp-done'); ctick(); }
  [hI, mI, sI].forEach(function (e) { e.addEventListener('input', function () { if (!crun) setFromInputs(); }); });
  var cs = KP.btn('Start', function () { if (crun) { left = end - Date.now(); crun = false; clearInterval(timer); cs.textContent = 'Start'; } else { if (left <= 0) setFromInputs(); if (left <= 0) return; end = Date.now() + left; crun = true; cs.textContent = 'Pause'; timer = setInterval(ctick, 200); } });
  var presets = KP.row([1, 3, 5, 10, 15, 30].map(function (m) { return KP.btn(m + ' min', function () { hI.value = 0; mI.value = m; sI.value = 0; crun = false; clearInterval(timer); cs.textContent = 'Start'; setFromInputs(); }, 'ghost'); }));
  root.appendChild(KP.card([h('b', { text: 'Countdown timer' }), KP.row([KP.field('Hours', hI), KP.field('Minutes', mI), KP.field('Seconds', sI)]), presets, cd, KP.row([cs, KP.btn('Reset', function () { crun = false; clearInterval(timer); cs.textContent = 'Start'; document.title = document.title.replace('⏰ Time is up!', '') || 'Timer'; setFromInputs(); }, 'ghost')])]));
  setFromInputs();
});
