KP.mount(function (root) {
  var h = KP.h, WORDS = {
    Animals: ['ELEPHANT', 'GIRAFFE', 'KANGAROO', 'DOLPHIN', 'PENGUIN', 'TIGER', 'BUTTERFLY', 'CROCODILE', 'SQUIRREL', 'OCTOPUS', 'ZEBRA', 'RHINOCEROS'],
    Countries: ['BANGLADESH', 'CANADA', 'NORWAY', 'BRAZIL', 'JAPAN', 'EGYPT', 'MOROCCO', 'PORTUGAL', 'ICELAND', 'MALAYSIA', 'ARGENTINA', 'TURKEY'],
    Food: ['BIRYANI', 'PANCAKE', 'NOODLES', 'MANGO', 'CHOCOLATE', 'SANDWICH', 'AVOCADO', 'PINEAPPLE', 'DUMPLING', 'OMELETTE', 'YOGURT', 'WATERMELON'],
    Travel: ['PASSPORT', 'SUITCASE', 'AIRPORT', 'MOUNTAIN', 'ISLAND', 'COMPASS', 'BACKPACK', 'VOLCANO', 'TICKET', 'JOURNEY', 'HARBOUR', 'WATERFALL'],
    Science: ['GRAVITY', 'MOLECULE', 'PLANET', 'OXYGEN', 'MAGNET', 'TELESCOPE', 'ENERGY', 'GALAXY', 'NEUTRON', 'FOSSIL', 'CLIMATE', 'ELECTRIC'] };
  var cat = KP.select(Object.keys(WORDS)), word, got, miss, over, sc = KP.store.get('hang', { w: 0, l: 0 });
  var cv = h('canvas', { width: 220, height: 240, class: 'kp-hang' }), wd = h('div', { class: 'kp-hang-word' }), keys = h('div', { class: 'kp-hang-keys' }), msg = h('p', { style: { fontWeight: 700 } });
  function pic() { var c = cv.getContext('2d'); c.clearRect(0, 0, 220, 240); c.strokeStyle = '#eaf6f3'; c.lineWidth = 4; c.lineCap = 'round';
    var p = [function () { c.moveTo(20, 230); c.lineTo(200, 230); }, function () { c.moveTo(60, 230); c.lineTo(60, 20); c.lineTo(150, 20); c.lineTo(150, 45); }, function () { c.moveTo(170, 70); c.arc(150, 70, 20, 0, Math.PI * 2); }, function () { c.moveTo(150, 90); c.lineTo(150, 160); }, function () { c.moveTo(150, 105); c.lineTo(120, 135); }, function () { c.moveTo(150, 105); c.lineTo(180, 135); }, function () { c.moveTo(150, 160); c.lineTo(125, 200); }, function () { c.moveTo(150, 160); c.lineTo(175, 200); }];
    c.beginPath(); for (var i = 0; i < Math.min(p.length, miss.length + 2); i++) p[i](); c.stroke(); }
  function start() { var l = WORDS[cat.value]; word = l[Math.floor(Math.random() * l.length)]; got = []; miss = []; over = false; draw(); msg.textContent = 'Guess a letter. 6 wrong guesses and you lose.'; }
  function guess(L) {
    if (over || got.indexOf(L) >= 0 || miss.indexOf(L) >= 0) return;
    if (word.indexOf(L) >= 0) got.push(L); else miss.push(L);
    var won = word.split('').every(function (x) { return got.indexOf(x) >= 0; });
    if (won) { over = true; sc.w++; msg.textContent = '🎉 You got it: ' + word; } else if (miss.length >= 6) { over = true; sc.l++; msg.textContent = '😵 The word was ' + word; }
    else msg.textContent = (6 - miss.length) + ' wrong guesses left';
    KP.store.set('hang', sc); draw();
  }
  function draw() { pic(); wd.textContent = word.split('').map(function (x) { return got.indexOf(x) >= 0 || over ? x : '_'; }).join(' ');
    keys.innerHTML = ''; 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').forEach(function (L) { keys.appendChild(h('button', { type: 'button', class: 'kp-key' + (got.indexOf(L) >= 0 ? ' ok' : miss.indexOf(L) >= 0 ? ' no' : ''), text: L, disabled: over || got.indexOf(L) >= 0 || miss.indexOf(L) >= 0, onclick: function () { guess(L); } })); });
    keys.appendChild(h('p', { text: 'Won ' + sc.w + ' · Lost ' + sc.l })); }
  document.addEventListener('keydown', function (e) { if (!keys.isConnected || /input|select|textarea/i.test(e.target.tagName)) return; if (/^[a-z]$/i.test(e.key)) guess(e.key.toUpperCase()); });
  cat.addEventListener('change', start);
  root.appendChild(h('div', { class: 'kp-game-wrap' }, [KP.row([KP.field('Category', cat), KP.btn('New word', start)]), cv, wd, msg, keys]));
  start();
});
