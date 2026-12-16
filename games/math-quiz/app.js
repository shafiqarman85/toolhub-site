KP.mount(function (root) {
  var h = KP.h, lvl = KP.select([['1', 'Easy (+ −, up to 20)'], ['2', 'Medium (+ − ×, up to 100)'], ['3', 'Hard (all four, bigger)']]), q = h('div', { class: 'kp-clock' }), opts = h('div', { class: 'kp-quiz-opts' }), info = h('p', { style: { fontWeight: 700 } });
  var score = 0, n = 0, time = 0, timer, ans, best = KP.store.get('math:best', {});
  function r(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function make() {
    var L = +lvl.value, ops = L === 1 ? ['+', '−'] : L === 2 ? ['+', '−', '×'] : ['+', '−', '×', '÷'], op = ops[r(0, ops.length - 1)], a, b, m = L === 1 ? 20 : L === 2 ? 100 : 500;
    if (op === '+') { a = r(1, m / 2); b = r(1, m / 2); ans = a + b; } else if (op === '−') { a = r(1, m); b = r(1, a); ans = a - b; } else if (op === '×') { a = r(2, L === 2 ? 12 : 25); b = r(2, 12); ans = a * b; } else { b = r(2, 12); ans = r(2, 20); a = b * ans; }
    q.textContent = a + ' ' + op + ' ' + b + ' = ?';
    var set = [ans]; while (set.length < 4) { var x = ans + r(-10, 10); if (x >= 0 && set.indexOf(x) < 0) set.push(x); } set.sort(function () { return Math.random() - .5; });
    opts.innerHTML = ''; set.forEach(function (x) { var bt = KP.btn(String(x), function () { if (time <= 0) return; n++; if (x === ans) { score++; bt.classList.add('ok'); } else bt.classList.add('no'); setTimeout(make, 220); stat(); }); opts.appendChild(bt); });
  }
  function stat() { info.textContent = (time > 0 ? time + 's · ' : '') + 'Score ' + score + ' / ' + n + ' · Best ' + (best[lvl.value] || 0); }
  function start() { clearInterval(timer); score = 0; n = 0; time = 60; make(); stat(); timer = setInterval(function () { time--; if (time <= 0) { clearInterval(timer); if (score > (best[lvl.value] || 0)) { best[lvl.value] = score; KP.store.set('math:best', best); } q.textContent = '⏰ ' + score + ' correct!'; opts.innerHTML = ''; } stat(); }, 1000); }
  root.appendChild(h('div', { class: 'kp-game-wrap' }, [KP.row([lvl, KP.btn('Start 60-second quiz', start)]), info, q, opts]));
  q.textContent = 'Ready?'; stat();
});
