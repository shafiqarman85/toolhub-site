KP.mount(function (root) {
  var h = KP.h, disp = h('input', { class: 'kp-in kp-calc-disp', 'aria-label': 'Expression' }), res = h('div', { class: 'kp-big', text: '0' });
  var deg = true, mem = 0, hist = KP.store.get('sci:hist', []), histEl = h('div', { class: 'kp-note' });
  var modeB = KP.btn('DEG', function () { deg = !deg; modeB.textContent = deg ? 'DEG' : 'RAD'; live(); }, 'ghost');
  function fact(n) { if (n < 0 || n !== Math.floor(n) || n > 170) return NaN; var r = 1; for (var i = 2; i <= n; i++) r *= i; return r; }
  function evalExpr(s) {
    s = s.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/π/g, '(PI)').replace(/√/g, 'sqrt').replace(/\^/g, '**');
    if (/[^0-9+\-*/().,%!a-zA-Z\s]/.test(s)) throw new Error('bad');
    s = s.replace(/(\d+(?:\.\d+)?|\))!/g, 'fact($1)').replace(/(\d+(?:\.\d+)?)%/g, '($1/100)');
    var ok = /^(?:\s|\d|\.|,|[+\-*/()]|sin|cos|tan|asin|acos|atan|log|ln|sqrt|abs|fact|PI|e|ANS)*$/;
    if (!ok.test(s)) throw new Error('bad');
    var t = function (f) { return function (x) { return f(deg ? x * Math.PI / 180 : x); }; }, it = function (f) { return function (x) { var r = f(x); return deg ? r * 180 / Math.PI : r; }; };
    var fn = new Function('sin', 'cos', 'tan', 'asin', 'acos', 'atan', 'log', 'ln', 'sqrt', 'abs', 'fact', 'PI', 'e', 'ANS', 'return (' + (s || '0') + ');');
    return fn(t(Math.sin), t(Math.cos), t(Math.tan), it(Math.asin), it(Math.acos), it(Math.atan), Math.log10, Math.log, Math.sqrt, Math.abs, fact, Math.PI, Math.E, KP.store.get('sci:ans', 0));
  }
  function show(v) { return isFinite(v) ? String(Number(v.toPrecision(12))) : 'Error'; }
  function live() { try { res.textContent = show(evalExpr(disp.value)); } catch (e) { res.textContent = '…'; } }
  function equals() { try { var v = evalExpr(disp.value); if (!isFinite(v)) throw 0; KP.store.set('sci:ans', v); hist.unshift(disp.value + ' = ' + show(v)); hist = hist.slice(0, 8); KP.store.set('sci:hist', hist); histEl.textContent = hist.join('   ·   '); disp.value = show(v); res.textContent = show(v); } catch (e) { res.textContent = 'Error'; } }
  function ins(t) { var p = disp.selectionStart != null ? disp.selectionStart : disp.value.length; disp.value = disp.value.slice(0, p) + t + disp.value.slice(disp.selectionEnd || p); disp.focus(); disp.setSelectionRange(p + t.length, p + t.length); live(); }
  var keys = [['sin(', 'cos(', 'tan(', 'ln(', 'log(', '('], ['asin(', 'acos(', 'atan(', '√(', '^', ')'], ['7', '8', '9', '÷', 'π', '!'], ['4', '5', '6', '×', 'e', '%'], ['1', '2', '3', '−', 'ANS', 'C'], ['0', '.', '⌫', '+', 'M+', '=']];
  var pad = h('div', { class: 'kp-calc-pad' });
  keys.forEach(function (row) { row.forEach(function (k) {
    var b = KP.btn(k.replace('(', ''), function () {
      if (k === '=') equals(); else if (k === 'C') { disp.value = ''; live(); } else if (k === '⌫') { disp.value = disp.value.slice(0, -1); live(); }
      else if (k === 'M+') { try { mem += evalExpr(disp.value); b.title = 'Memory: ' + mem; } catch (e) {} } else ins(k);
    }, /\d|\./.test(k) ? 'kp-num' : (k === '=' ? '' : 'ghost'));
    pad.appendChild(b);
  }); });
  disp.addEventListener('input', live); disp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); equals(); } });
  histEl.textContent = hist.join('   ·   ');
  root.appendChild(KP.card([KP.row([modeB, h('span', { class: 'kp-note', text: 'Type with your keyboard or tap the keys. Press Enter for =.' })]), disp, res, pad, histEl]));
});
