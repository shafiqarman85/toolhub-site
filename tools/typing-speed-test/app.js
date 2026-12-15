KP.mount(function (root) {
  var h = KP.h, TEXTS = [
    'The quick brown fox jumps over the lazy dog while the sun sets slowly behind the green hills and the river keeps flowing to the sea.',
    'Travel teaches us that the world is bigger than our fears. Pack light, stay curious, talk to strangers and always carry a little patience.',
    'Good habits are built one small step at a time. Drink water, take short walks, read a few pages every day and sleep at the same hour.',
    'A computer is only as useful as the person using it. Learning to type fast and accurately saves hours of time every single week.',
    'Rain on a tin roof, a cup of hot tea and a good book are some of the simplest pleasures that make an ordinary evening feel special.'];
  var dur = KP.select([[30, '30 seconds'], [60, '1 minute'], [120, '2 minutes']]); dur.value = 60;
  var show = h('div', { class: 'kp-type-text' }), inp = h('textarea', { class: 'kp-in kp-ta', rows: 3, placeholder: 'Start typing here to begin the test…', spellcheck: 'false', autocapitalize: 'off', autocomplete: 'off' });
  var stats = h('div', { class: 'kp-chips' }), best = KP.store.get('type:best', 0), text = '', t0 = 0, timer = null, over = false;
  function chip(a, b) { return h('div', { class: 'kp-chip' }, [h('b', { text: a }), h('small', { text: b })]); }
  function reset() {
    clearInterval(timer); timer = null; over = false; t0 = 0; inp.disabled = false; inp.value = '';
    text = ''; while (text.length < 400) text += TEXTS[Math.floor(Math.random() * TEXTS.length)] + ' ';
    text = text.trim(); render(); update();
  }
  function render() {
    var v = inp.value; show.innerHTML = '';
    for (var i = 0; i < Math.min(text.length, v.length + 160); i++) { var c = text[i], cls = i < v.length ? (v[i] === c ? 'ok' : 'bad') : (i === v.length ? 'cur' : ''); show.appendChild(h('span', { class: cls, text: c })); }
  }
  function update() {
    var secs = t0 ? Math.min(+dur.value, (Date.now() - t0) / 1000) : 0, v = inp.value, ok = 0;
    for (var i = 0; i < v.length; i++) if (v[i] === text[i]) ok++;
    var wpm = secs ? Math.round(ok / 5 / (secs / 60)) : 0, acc = v.length ? Math.round(ok / v.length * 100) : 100;
    stats.innerHTML = ''; stats.appendChild(chip(Math.max(0, Math.ceil(+dur.value - secs)) + 's', 'time left')); stats.appendChild(chip(wpm, 'words per minute')); stats.appendChild(chip(acc + '%', 'accuracy')); stats.appendChild(chip(best, 'your best WPM'));
    if (t0 && secs >= +dur.value && !over) { over = true; clearInterval(timer); inp.disabled = true; if (wpm > best && acc >= 85) { best = wpm; KP.store.set('type:best', best); } stats.appendChild(h('p', { class: 'kp-big', text: 'Done! ' + wpm + ' WPM at ' + acc + '% accuracy.' })); }
  }
  inp.addEventListener('input', function () { if (over) return; if (!t0) { t0 = Date.now(); timer = setInterval(update, 250); } render(); update(); });
  inp.addEventListener('paste', function (e) { e.preventDefault(); });
  dur.addEventListener('change', reset);
  root.appendChild(KP.card([KP.row([KP.field('Test length', dur), KP.btn('New test', reset, 'ghost')]), stats, show, inp]));
  reset();
});
