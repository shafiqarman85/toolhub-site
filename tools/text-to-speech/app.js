KP.mount(function (root) {
  var h = KP.h;
  if (!('speechSynthesis' in window)) { root.appendChild(KP.card([h('p', { text: 'Sorry, your browser does not support text to speech. Try the latest Chrome, Edge or Safari.' })])); return; }
  var ta = h('textarea', { class: 'kp-in kp-ta', rows: 8 }); ta.value = KP.store.get('tts:text', 'Hello! Type or paste any text here and press Speak.');
  var voice = KP.select([]), rate = KP.input({ type: 'range', min: 0.5, max: 2, step: 0.1, value: 1 }), pitch = KP.input({ type: 'range', min: 0.5, max: 2, step: 0.1, value: 1 });
  var info = h('p', { class: 'kp-note' }), voices = [];
  function load() {
    voices = speechSynthesis.getVoices().slice().sort(function (a, b) { return a.lang.localeCompare(b.lang); });
    voice.innerHTML = '';
    voices.forEach(function (v, i) { voice.appendChild(h('option', { value: i, text: v.name + ' (' + v.lang + ')' })); });
    var pref = KP.store.get('tts:voice', ''), idx = voices.findIndex(function (v) { return v.name === pref; });
    if (idx < 0) idx = voices.findIndex(function (v) { return /^en/.test(v.lang) && v.default; });
    if (idx >= 0) voice.value = idx;
    info.textContent = voices.length + ' voices on this device. Bangla and other languages appear if your device has them installed.';
  }
  load(); speechSynthesis.onvoiceschanged = load;
  function speak() {
    speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(ta.value), v = voices[+voice.value];
    if (v) { u.voice = v; u.lang = v.lang; KP.store.set('tts:voice', v.name); }
    u.rate = +rate.value; u.pitch = +pitch.value; KP.store.set('tts:text', ta.value);
    speechSynthesis.speak(u);
  }
  root.appendChild(KP.card([ta, KP.field('Voice', voice), KP.row([KP.field('Speed', rate), KP.field('Pitch', pitch)], 'kp-two'),
    KP.row([KP.btn('▶ Speak', speak), KP.btn('Pause', function () { speechSynthesis.pause(); }, 'ghost'), KP.btn('Resume', function () { speechSynthesis.resume(); }, 'ghost'), KP.btn('Stop', function () { speechSynthesis.cancel(); }, 'ghost')]), info]));
});
