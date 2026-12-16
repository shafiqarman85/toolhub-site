KP.mount(function (root) {
  var h = KP.h, SU = ['♠', '♥', '♦', '♣'], RK = ['', 'A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
  var S, sel = null, hist = [], t0 = 0, tm = null, won = false;
  var draw3 = KP.select([['1', 'Draw 1 card'], ['3', 'Draw 3 cards']]); draw3.value = KP.store.get('sol-draw', '1');
  var table = h('div', { class: 'kp-sol' }), info = h('p', { class: 'kp-sol-info' }), msg = h('p', { style: { fontWeight: 700, minHeight: '1.4em', textAlign: 'center' } });
  var stats = KP.store.get('sol-stats', { p: 0, w: 0 });
  function red(c) { return c.s === 1 || c.s === 2; }
  function deal() {
    var d = []; for (var s = 0; s < 4; s++) for (var r = 1; r <= 13; r++) d.push({ s: s, r: r, up: false });
    for (var i = d.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = d[i]; d[i] = d[j]; d[j] = x; }
    S = { stock: [], waste: [], f: [[], [], [], []], t: [[], [], [], [], [], [], []], moves: 0 };
    for (var c = 0; c < 7; c++) for (var k = 0; k <= c; k++) { var card = d.pop(); card.up = k === c; S.t[c].push(card); }
    S.stock = d; sel = null; hist = []; won = false; msg.textContent = ''; stats.p++; KP.store.set('sol-stats', stats);
    t0 = Date.now(); clearInterval(tm); tm = setInterval(tick, 1000); render();
  }
  function tick() { if (won) return; var s = Math.floor((Date.now() - t0) / 1000); info.textContent = 'Moves ' + S.moves + ' · Time ' + Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0') + ' · Won ' + stats.w + ' of ' + stats.p; }
  function snap() { hist.push(JSON.stringify(S)); if (hist.length > 200) hist.shift(); }
  function pile(p) { return p.k === 'w' ? S.waste : p.k === 'f' ? S.f[p.i] : S.t[p.i]; }
  function canF(card, fi) { var f = S.f[fi]; return f.length ? (f[f.length - 1].s === card.s && f[f.length - 1].r === card.r - 1) : card.r === 1; }
  function canT(card, ti) { var t = S.t[ti]; if (!t.length) return card.r === 13; var top = t[t.length - 1]; return top.up && red(top) !== red(card) && top.r === card.r + 1; }
  function moving(p) { var src = pile(p); return p.k === 't' ? src.slice(p.n) : src.slice(-1); }
  function move(p, dest) {
    var cards = moving(p); if (!cards.length) return false;
    if (dest.k === 'f') { if (cards.length !== 1 || !canF(cards[0], dest.i)) return false; }
    else if (dest.k === 't') { if (dest.i === p.i && p.k === 't') return false; if (!canT(cards[0], dest.i)) return false; }
    snap(); var src = pile(p); src.splice(src.length - cards.length, cards.length); pile(dest).push.apply(pile(dest), cards);
    if (p.k === 't' && src.length && !src[src.length - 1].up) src[src.length - 1].up = true;
    S.moves++; sel = null; check(); render(); return true;
  }
  function toFound(p) { var c = moving(p); if (c.length !== 1) return false; for (var i = 0; i < 4; i++) if (canF(c[0], i)) return move(p, { k: 'f', i: i }); return false; }
  function stockClick() {
    snap(); sel = null;
    if (!S.stock.length) { if (!S.waste.length) { hist.pop(); return; } S.stock = S.waste.reverse().map(function (c) { c.up = false; return c; }); S.waste = []; }
    else { var n = Math.min(+draw3.value, S.stock.length); for (var i = 0; i < n; i++) { var c = S.stock.pop(); c.up = true; S.waste.push(c); } }
    S.moves++; render();
  }
  function check() {
    if (S.f.every(function (f) { return f.length === 13; })) { won = true; stats.w++; KP.store.set('sol-stats', stats); clearInterval(tm); msg.textContent = '🎉 You won in ' + S.moves + ' moves!'; tick(); }
  }
  function canAuto() { return !S.stock.length && !S.waste.length && S.t.every(function (t) { return t.every(function (c) { return c.up; }); }) && !won; }
  function auto() {
    var go = function () { for (var i = 0; i < 7; i++) if (S.t[i].length && toFound({ k: 't', i: i, n: S.t[i].length - 1 })) return setTimeout(go, 70); };
    go();
  }
  function hint() {
    for (var i = 0; i < 7; i++) { var t = S.t[i]; if (t.length && toFoundTest(t[t.length - 1])) return say('Move the ' + name(t[t.length - 1]) + ' to a foundation.'); }
    if (S.waste.length && toFoundTest(S.waste[S.waste.length - 1])) return say('Move the ' + name(S.waste[S.waste.length - 1]) + ' to a foundation.');
    for (i = 0; i < 7; i++) { var n = S.t[i].findIndex(function (c) { return c.up; }); if (n < 0) continue; for (var j = 0; j < 7; j++) if (j !== i && canT(S.t[i][n], j) && !(n === 0 && S.t[i][n].r === 13)) return say('Move the ' + name(S.t[i][n]) + ' onto column ' + (j + 1) + '.'); }
    if (S.waste.length) { var w = S.waste[S.waste.length - 1]; for (j = 0; j < 7; j++) if (canT(w, j)) return say('Move the ' + name(w) + ' onto column ' + (j + 1) + '.'); }
    say(S.stock.length || S.waste.length ? 'Draw from the stock.' : 'No moves left. Try Undo or a new game.');
  }
  function toFoundTest(c) { for (var i = 0; i < 4; i++) if (canF(c, i)) return true; return false; }
  function name(c) { return RK[c.r] + SU[c.s]; }
  function say(t) { msg.textContent = '💡 ' + t; }
  function cardEl(c, onclick, extra) {
    var el = h('div', { class: 'kp-sol-card' + (c.up ? (red(c) ? ' red' : '') : ' back') + (extra || ''), role: 'button', tabindex: 0, 'aria-label': c.up ? name(c) : 'Face-down card', onclick: onclick });
    if (c.up) el.innerHTML = '<b>' + RK[c.r] + '<i>' + SU[c.s] + '</i></b><span>' + SU[c.s] + '</span>';
    return el;
  }
  function slot(onclick, label) { return h('div', { class: 'kp-sol-slot', onclick: onclick, html: label || '' }); }
  function same(a, b) { return a && b && a.k === b.k && a.i === b.i && (a.k !== 't' || a.n === b.n); }
  function pick(p) {
    if (won) return;
    if (sel && same(sel, p)) { if (!toFound(p)) { sel = null; render(); } return; }
    if (sel && p.k !== 'w') { if (move(sel, p)) return; }
    sel = p; msg.textContent = ''; render();
  }
  function dest(d) { if (sel && move(sel, d)) return; if (sel) { sel = null; render(); } }
  function render() {
    table.innerHTML = '';
    var top = h('div', { class: 'kp-sol-top' });
    var st = S.stock.length ? cardEl(S.stock[S.stock.length - 1], stockClick) : slot(stockClick, '↻');
    top.appendChild(h('div', { class: 'kp-sol-pile' }, [st]));
    var wp = h('div', { class: 'kp-sol-pile kp-sol-waste' }), show = S.waste.slice(-(+draw3.value));
    if (!show.length) wp.appendChild(slot(null));
    show.forEach(function (c, k) { var isTop = k === show.length - 1, el = cardEl(c, isTop ? function () { pick({ k: 'w' }); } : null, isTop && sel && sel.k === 'w' ? ' sel' : ''); el.style.left = (k * 18) + 'px'; el.style.zIndex = k; wp.appendChild(el); });
    top.appendChild(wp); top.appendChild(h('div', { class: 'kp-sol-gap' }));
    S.f.forEach(function (f, i) {
      var p = h('div', { class: 'kp-sol-pile' });
      p.appendChild(f.length ? cardEl(f[f.length - 1], function () { if (sel) dest({ k: 'f', i: i }); else pick({ k: 'f', i: i }); }, sel && sel.k === 'f' && sel.i === i ? ' sel' : '') : slot(function () { dest({ k: 'f', i: i }); }, '<span>A</span>'));
      top.appendChild(p);
    });
    table.appendChild(top);
    var tab = h('div', { class: 'kp-sol-tab' });
    S.t.forEach(function (col, i) {
      var c = h('div', { class: 'kp-sol-col' }), y = 0;
      if (!col.length) c.appendChild(slot(function () { dest({ k: 't', i: i }); }, 'K'));
      col.forEach(function (card, n) {
        var hi = sel && sel.k === 't' && sel.i === i && n >= sel.n;
        var el = cardEl(card, card.up ? function (ev) { ev.stopPropagation(); if (sel && !(sel.k === 't' && sel.i === i)) { if (move(sel, { k: 't', i: i })) return; } pick({ k: 't', i: i, n: n }); } : null, hi ? ' sel' : '');
        el.style.top = 'calc(var(--kp-sol-w) * ' + y.toFixed(2) + ')'; el.style.zIndex = n; c.appendChild(el); y += card.up ? 0.36 : 0.16;
      });
      c.style.height = 'calc(var(--kp-sol-w) * ' + (1.4 + y).toFixed(2) + ')';
      c.addEventListener('click', function () { dest({ k: 't', i: i }); });
      tab.appendChild(c);
    });
    table.appendChild(tab);
    autoBtn.style.display = canAuto() ? '' : 'none';
    tick();
  }
  var autoBtn = KP.btn('⚡ Finish automatically', auto);
  draw3.addEventListener('change', function () { KP.store.set('sol-draw', draw3.value); deal(); });
  root.appendChild(h('div', { class: 'kp-game-wrap' }, [
    KP.row([draw3, KP.btn('New game', deal), KP.btn('Undo', function () { if (hist.length) { S = JSON.parse(hist.pop()); sel = null; won = false; render(); } }, 'ghost'), KP.btn('Hint', hint, 'ghost'), autoBtn]),
    msg, table, info,
    h('small', { text: 'Tap a card, then tap where it should go. Tap a selected card again to send it to a foundation. Build the four foundations from Ace to King by suit.' })]));
  deal();
});
