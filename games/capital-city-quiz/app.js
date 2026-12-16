KP.mount(function (root) {
  var h = KP.h, D = [['Bangladesh', 'Dhaka'], ['India', 'New Delhi'], ['Pakistan', 'Islamabad'], ['Nepal', 'Kathmandu'], ['Sri Lanka', 'Sri Jayawardenepura Kotte'], ['Bhutan', 'Thimphu'], ['Maldives', 'Malé'], ['China', 'Beijing'], ['Japan', 'Tokyo'], ['South Korea', 'Seoul'], ['Thailand', 'Bangkok'], ['Malaysia', 'Kuala Lumpur'], ['Indonesia', 'Jakarta'], ['Philippines', 'Manila'], ['Vietnam', 'Hanoi'], ['Saudi Arabia', 'Riyadh'], ['United Arab Emirates', 'Abu Dhabi'], ['Qatar', 'Doha'], ['Turkey', 'Ankara'], ['Iran', 'Tehran'], ['Egypt', 'Cairo'], ['Morocco', 'Rabat'], ['Nigeria', 'Abuja'], ['Kenya', 'Nairobi'], ['South Africa', 'Pretoria'], ['United Kingdom', 'London'], ['France', 'Paris'], ['Germany', 'Berlin'], ['Italy', 'Rome'], ['Spain', 'Madrid'], ['Portugal', 'Lisbon'], ['Netherlands', 'Amsterdam'], ['Switzerland', 'Bern'], ['Norway', 'Oslo'], ['Sweden', 'Stockholm'], ['Poland', 'Warsaw'], ['Romania', 'Bucharest'], ['Greece', 'Athens'], ['Russia', 'Moscow'], ['Canada', 'Ottawa'], ['United States', 'Washington, D.C.'], ['Mexico', 'Mexico City'], ['Brazil', 'Brasília'], ['Argentina', 'Buenos Aires'], ['Chile', 'Santiago'], ['Australia', 'Canberra'], ['New Zealand', 'Wellington'], ['Iceland', 'Reykjavík'], ['Ireland', 'Dublin'], ['Austria', 'Vienna']];
  var q = h('div', { class: 'kp-big', style: { color: '#f5f0e7' } }), opts = h('div', { class: 'kp-quiz-opts kp-quiz-col' }), info = h('p', { style: { fontWeight: 700 } }), score = 0, n = 0, order, best = KP.store.get('cap:best', 0);
  var dir = KP.select([['c', 'Country → capital'], ['k', 'Capital → country']]);
  function start() { order = D.slice().sort(function () { return Math.random() - .5; }).slice(0, 15); score = 0; n = 0; next(); }
  function next() {
    if (n >= order.length) { if (score > best) { best = score; KP.store.set('cap:best', best); } q.textContent = '🎉 ' + score + ' / ' + order.length + ' correct'; opts.innerHTML = ''; info.textContent = 'Best: ' + best + ' / 15'; return; }
    var it = order[n], ask = dir.value === 'c' ? 0 : 1, right = it[1 - ask]; q.textContent = (ask === 0 ? 'Capital of ' : 'Which country has the capital ') + it[ask] + '?';
    var set = [right]; while (set.length < 4) { var x = D[Math.floor(Math.random() * D.length)][1 - ask]; if (set.indexOf(x) < 0) set.push(x); } set.sort(function () { return Math.random() - .5; });
    opts.innerHTML = ''; var done = false;
    set.forEach(function (x) { var b = KP.btn(x, function () { if (done) return; done = true; if (x === right) { score++; b.classList.add('ok'); } else { b.classList.add('no'); [].forEach.call(opts.children, function (c) { if (c.textContent === right) c.classList.add('ok'); }); } n++; info.textContent = 'Question ' + Math.min(n + 1, order.length) + ' of ' + order.length + ' · Score ' + score; setTimeout(next, 900); }); opts.appendChild(b); });
  }
  dir.addEventListener('change', start);
  root.appendChild(h('div', { class: 'kp-game-wrap' }, [KP.row([dir, KP.btn('New quiz', start)]), info, q, opts]));
  start(); info.textContent = 'Question 1 of 15 · Score 0';
});
