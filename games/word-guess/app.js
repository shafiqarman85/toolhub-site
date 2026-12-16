KP.mount(function (root) {
  var h = KP.h;
  var WORDS = ('about above actor acute admit adopt adult after again agent agree ahead alarm album alert alike alive allow alone along alter amber among angel anger angle angry apart apple apply arena argue arise armor array arrow aside asset audio avoid award aware bacon badge baker basic basin beach beard beast begin being below bench berry birth black blade blame blank blast blend bless blind block blood bloom board boast bonus boost booth bound brain brake brand brass brave bread break brick bride brief bring broad brown brush build bunch burst buyer cabin cable camel canal candy cargo carry catch cause chain chair chalk charm chart chase cheap check cheek cheer chess chest chief child chill choir civil claim class clean clear clerk click cliff climb clock close cloth cloud coach coast color couch could count court cover crack craft crane crash cream crisp cross crowd crown crust curve cycle daily dairy dance dealt death delay depth diary dirty dizzy donor doubt dough draft drain drama dream dress drift drink drive eager eagle early earth eight elbow elder empty enjoy enter entry equal error essay event every exact exist extra faith false fancy feast fence ferry fever field fifth fifty fight final flame flash fleet flesh float flood floor flour fluid focus force forge forth forty forum found frame fresh front frost fruit fully funny giant given glass globe glory glove grace grade grain grand grant grape graph grass great green greet grief group grown guard guess guest guide habit happy harsh heart heavy hedge hello hobby honey honor horse hotel house human humor hurry ideal image index inner input issue ivory jelly jewel joint judge juice jumbo kayak knife knock label labor large laser later laugh layer learn lemon level light limit linen liver local logic loose lucky lunch magic major maker mango maple march match mayor medal media melon mercy metal meter might minor minus mixed model money month moral motor mount mouse mouth movie music naive nerve never night noble noise north novel nurse ocean offer often olive onion opera orbit order organ other ought ounce outer owner oxide paint panel paper party pasta patch pause peace peach pearl pedal penny phase phone photo piano piece pilot pitch pizza place plain plane plant plate plaza point polar porch pound power press price pride prime print prize proof proud prove pulse punch pupil queen query quick quiet quite quota radar radio raise rally ranch range rapid ratio reach react ready realm relax reply rider ridge rifle right rival river roast robot rocky round route royal rural salad sauce scale scarf scene scent scope score scout sense serve seven shade shake shape share shark sharp sheep sheet shelf shell shift shine shirt shock shore short shout sight silly since skill skirt sleep slice slide slope small smart smile smoke snack snake solar solid solve sound south space spare speak speed spell spend spice spike spoon sport spray squad stack staff stage stair stamp stand start state steam steel stick still stone stool storm story stove strap straw strip study style sugar suite sunny super sweet swift swing sword table taste teach teeth thank theme thick thing think third three throw thumb tiger tight title toast today token tooth topic torch total touch tower trace track trade trail train treat trend trial tribe trick truck truly trunk trust truth tulip twice uncle under union unity until upper upset urban usage usual valid value vapor vault video visit vital vivid vocal voice wagon waste watch water whale wheat wheel where white whole width woman world worry worth wrist write wrong yacht young youth zebra').split(' ');
  var ROWS = 6, ans, rows, cur, done, mode = KP.select([['daily', 'Daily puzzle'], ['free', 'Unlimited']]);
  var stats = KP.store.get('wg-stats', { p: 0, w: 0, s: 0, best: 0, dist: [0, 0, 0, 0, 0, 0], last: '' });
  var grid = h('div', { class: 'kp-wg-grid' }), kb = h('div', { class: 'kp-wg-kb' }), msg = h('p', { class: 'kp-wg-msg', 'aria-live': 'polite' }), st = h('p', { class: 'kp-wg-st' }), keys = {};
  function dayNo() { var d = new Date(); return Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(2026, 0, 1)) / 864e5); }
  function pickDaily() { var n = dayNo(), x = (n * 2654435761) % 4294967296; return WORDS[x % WORDS.length]; }
  function start() {
    ans = mode.value === 'daily' ? pickDaily() : WORDS[Math.floor(Math.random() * WORDS.length)];
    rows = []; cur = ''; done = false; msg.textContent = mode.value === 'daily' ? 'Daily puzzle #' + (dayNo() + 1) + ' – guess the 5-letter word.' : 'Guess the 5-letter word in 6 tries.';
    if (mode.value === 'daily') { var sv = KP.store.get('wg-day', null); if (sv && sv.n === dayNo()) { rows = sv.rows; done = sv.done; if (done) msg.textContent = 'You have played today\'s puzzle. The word was ' + ans.toUpperCase() + '. Try Unlimited mode!'; } }
    draw();
  }
  function score(g) {
    var r = ['x', 'x', 'x', 'x', 'x'], left = ans.split('');
    for (var i = 0; i < 5; i++) if (g[i] === ans[i]) { r[i] = 'g'; left[i] = null; }
    for (i = 0; i < 5; i++) if (r[i] !== 'g') { var k = left.indexOf(g[i]); if (k >= 0) { r[i] = 'y'; left[k] = null; } }
    return r;
  }
  function draw() {
    grid.innerHTML = ''; var best = {};
    for (var r = 0; r < ROWS; r++) {
      var g = rows[r] || (r === rows.length ? cur : ''), sc = rows[r] ? score(rows[r]) : null;
      for (var c = 0; c < 5; c++) {
        var ch = g[c] || '', cls = 'kp-wg-t' + (sc ? ' s-' + sc[c] : ch ? ' fill' : '');
        grid.appendChild(h('div', { class: cls, style: sc ? { animationDelay: (c * 0.08) + 's' } : null, text: ch.toUpperCase() }));
        if (sc) { var p = { g: 3, y: 2, x: 1 }[sc[c]]; if (!best[ch] || best[ch] < p) best[ch] = p; }
      }
    }
    for (var k in keys) { var v = best[k]; keys[k].className = 'kp-wg-k' + (v === 3 ? ' s-g' : v === 2 ? ' s-y' : v === 1 ? ' s-x' : ''); }
    st.textContent = 'Played ' + stats.p + ' · Won ' + (stats.p ? Math.round(stats.w / stats.p * 100) : 0) + '% · Streak ' + stats.s + ' · Best ' + stats.best;
  }
  function finish(win) {
    done = true; stats.p++;
    if (win) { stats.w++; stats.s++; stats.best = Math.max(stats.best, stats.s); stats.dist[rows.length - 1]++; msg.textContent = ['Genius! 🤯', 'Brilliant! 🌟', 'Great! 🎉', 'Nice! 👏', 'Good! 🙂', 'Phew! 😅'][rows.length - 1] + ' The word was ' + ans.toUpperCase() + '.'; }
    else { stats.s = 0; msg.textContent = 'Out of tries. The word was ' + ans.toUpperCase() + '.'; }
    KP.store.set('wg-stats', stats);
  }
  function key(k) {
    if (done) return;
    if (k === 'enter') {
      if (cur.length < 5) { msg.textContent = 'Type 5 letters first.'; shake(); return; }
      rows.push(cur); cur = '';
      if (rows[rows.length - 1] === ans) finish(true); else if (rows.length === ROWS) finish(false); else msg.textContent = (ROWS - rows.length) + ' tries left.';
      if (mode.value === 'daily') KP.store.set('wg-day', { n: dayNo(), rows: rows, done: done });
    } else if (k === 'back') cur = cur.slice(0, -1);
    else if (/^[a-z]$/.test(k) && cur.length < 5) cur += k;
    draw();
  }
  function shake() { var i = rows.length * 5; for (var c = 0; c < 5; c++) { var t = grid.children[i + c]; if (t) { t.classList.remove('shake'); void t.offsetWidth; t.classList.add('shake'); } } }
  ['qwertyuiop', 'asdfghjkl', '+zxcvbnm-'].forEach(function (line) {
    var r = h('div', { class: 'kp-wg-row' });
    line.split('').forEach(function (ch) {
      var k = ch === '+' ? 'enter' : ch === '-' ? 'back' : ch, b = h('button', { type: 'button', class: 'kp-wg-k', text: ch === '+' ? 'Enter' : ch === '-' ? '⌫' : ch.toUpperCase(), onclick: function () { key(k); } });
      if (ch === '+' || ch === '-') b.style.flex = '1.5'; else keys[ch] = b; r.appendChild(b);
    });
    kb.appendChild(r);
  });
  document.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey || /INPUT|TEXTAREA|SELECT/.test((e.target.tagName || ''))) return;
    var k = e.key === 'Enter' ? 'enter' : e.key === 'Backspace' ? 'back' : e.key.toLowerCase();
    if (k === 'enter' || k === 'back' || /^[a-z]$/.test(k)) { e.preventDefault(); key(k); }
  });
  mode.addEventListener('change', start);
  root.appendChild(h('div', { class: 'kp-game-wrap' }, [KP.row([mode, KP.btn('New word', function () { if (mode.value === 'daily') mode.value = 'free'; start(); })]), msg, grid, kb, st,
    h('small', { class: 'kp-wg-help', html: '<span class="kp-wg-sw s-g"></span> right letter, right place · <span class="kp-wg-sw s-y"></span> in the word, wrong place · <span class="kp-wg-sw s-x"></span> not in the word' })]));
  start();
});
