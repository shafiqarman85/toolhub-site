KP.mount(function (root) {
  var h = KP.h, COL = [['#22c55e', 330], ['#ef4444', 262], ['#eab308', 392], ['#3b82f6', 494]], seq = [], pos = 0, busy = true, best = KP.store.get('simon:best', 0), ac;
  var pads = h('div', { class: 'kp-simon' }), info = h('p', { style: { fontWeight: 700, fontSize: '1.15rem' } }), btns = [];
  function tone(f, d) { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); var o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = f; o.connect(g); g.connect(ac.destination); g.gain.setValueAtTime(.25, ac.currentTime); g.gain.exponentialRampToValueAtTime(.001, ac.currentTime + d); o.start(); o.stop(ac.currentTime + d); } catch (e) {} }
  function flash(i, d) { btns[i].classList.add('on'); tone(COL[i][1], d / 1000); setTimeout(function () { btns[i].classList.remove('on'); }, d * .8); }
  COL.forEach(function (c, i) { var b = h('button', { type: 'button', class: 'kp-simon-pad', style: { background: c[0] }, 'aria-label': 'Colour ' + (i + 1) }); b.addEventListener('pointerdown', function () { press(i); }); btns.push(b); pads.appendChild(b); });
  function play() { busy = true; info.textContent = 'Watch… (round ' + seq.length + ')'; var sp = Math.max(260, 620 - seq.length * 25); seq.forEach(function (x, k) { setTimeout(function () { flash(x, sp); }, 600 + k * (sp + 120)); }); setTimeout(function () { busy = false; pos = 0; info.textContent = 'Your turn: repeat ' + seq.length + ' colour' + (seq.length > 1 ? 's' : ''); }, 600 + seq.length * (sp + 120)); }
  function next() { seq.push(Math.floor(Math.random() * 4)); play(); }
  function press(i) { if (busy) return; flash(i, 250); if (i !== seq[pos]) { busy = true; tone(110, .6); var r = seq.length - 1; if (r > best) { best = r; KP.store.set('simon:best', best); } info.textContent = 'Wrong! You reached ' + r + ' · Best ' + best + '. Press Start.'; return; } pos++; if (pos === seq.length) { busy = true; setTimeout(next, 700); } }
  root.appendChild(h('div', { class: 'kp-game-wrap' }, [KP.btn('Start', function () { seq = []; next(); }), info, pads]));
  info.textContent = 'Watch the colours light up, then repeat them. Best: ' + best;
});
