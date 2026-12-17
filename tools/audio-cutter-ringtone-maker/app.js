KP.mount(function (root) {
  var h = KP.h, AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) { root.appendChild(h('p', { class: 'kp-err', text: 'This browser cannot edit audio. Please use a recent Chrome, Edge, Firefox or Safari.' })); return; }
  var ac = null, buf = null, name = 'audio', a = 0, b = 0, src = null, playStart = 0, raf;
  var cv = h('canvas', { width: 1200, height: 220, style: { width: '100%', height: '160px', background: '#0b2b2f', borderRadius: '12px', touchAction: 'none', cursor: 'pointer', display: 'block' } });
  var sIn = KP.input({ type: 'number', step: '0.1', min: 0, value: 0 }), eIn = KP.input({ type: 'number', step: '0.1', min: 0, value: 0 });
  var fin = KP.select([[0, 'No fade in'], [1, '1 s fade in'], [2, '2 s fade in'], [3, '3 s fade in']]), fout = KP.select([[0, 'No fade out'], [1, '1 s fade out'], [2, '2 s fade out'], [3, '3 s fade out']]); fout.value = 2;
  var vol = KP.select([[1, 'Volume 100%'], [1.5, 'Louder 150%'], [2, 'Louder 200%'], [0.7, 'Softer 70%']]);
  var preset = KP.select([['', 'Length…'], [30, '30 s (ringtone)'], [40, '40 s (iPhone max)'], [15, '15 s'], [60, '60 s']]);
  var info = h('p', { class: 'kp-note', 'aria-live': 'polite', text: 'Open an MP3, M4A, WAV, OGG or other audio file to start.' });
  var playB = KP.btn('▶ Play selection', play, 'ghost'), saveB = KP.btn('⬇ Save as WAV', save); playB.disabled = saveB.disabled = true;
  function t(s) { s = Math.max(0, s); var m = Math.floor(s / 60); return m + ':' + (s % 60).toFixed(1).padStart(4, '0'); }
  function draw(ph) {
    var x = cv.getContext('2d'), W = cv.width, H = cv.height; x.clearRect(0, 0, W, H);
    if (!buf) return;
    var d = buf.getChannelData(0), step = Math.ceil(d.length / W), sa = a / buf.duration * W, sb = b / buf.duration * W;
    x.fillStyle = 'rgba(127,227,212,.14)'; x.fillRect(sa, 0, sb - sa, H);
    for (var i = 0; i < W; i++) {
      var mn = 1, mx = -1; for (var j = i * step, k = Math.min(d.length, j + step); j < k; j += 4) { var v = d[j]; if (v < mn) mn = v; if (v > mx) mx = v; }
      x.fillStyle = i >= sa && i <= sb ? '#7fe3d4' : '#3c6b6e'; x.fillRect(i, (1 + mn) * H / 2, 1, Math.max(1, (mx - mn) * H / 2));
    }
    x.fillStyle = '#d8b16a'; x.fillRect(sa - 2, 0, 4, H); x.fillRect(sb - 2, 0, 4, H);
    x.font = 'bold 22px system-ui'; x.fillText(t(a), Math.min(sa + 6, W - 90), 26); x.fillText(t(b), Math.max(sb - 80, 0), H - 10);
    if (ph != null) { x.fillStyle = '#fff'; x.fillRect(ph / buf.duration * W, 0, 2, H); }
  }
  function setSel(na, nb) { if (!buf) return; a = Math.max(0, Math.min(na, buf.duration)); b = Math.max(a + 0.1, Math.min(nb, buf.duration)); sIn.value = a.toFixed(1); eIn.value = b.toFixed(1); info.textContent = name + ' · total ' + t(buf.duration) + ' · selection ' + t(b - a); draw(); }
  sIn.addEventListener('change', function () { setSel(+sIn.value, b); }); eIn.addEventListener('change', function () { setSel(a, +eIn.value); });
  preset.addEventListener('change', function () { if (preset.value) setSel(a, a + +preset.value); preset.value = ''; });
  cv.addEventListener('pointerdown', function (e) {
    if (!buf) return; var r = cv.getBoundingClientRect(); function at(ev) { return (ev.clientX - r.left) / r.width * buf.duration; }
    var s = at(e), which = Math.abs(s - a) < Math.abs(s - b) ? 'a' : 'b'; cv.setPointerCapture(e.pointerId);
    function mv(ev) { var v = at(ev); if (which === 'a') setSel(Math.min(v, b - 0.1), b); else setSel(a, Math.max(v, a + 0.1)); }
    mv(e); cv.onpointermove = mv; cv.onpointerup = function () { cv.onpointermove = null; };
  });
  function open(files) {
    var f = files[0]; name = f.name.replace(/\.[^.]+$/, ''); info.textContent = 'Reading ' + f.name + '…'; stopPlay();
    if (!ac) ac = new AC();
    f.arrayBuffer().then(function (ab) { return new Promise(function (res, rej) { var p = ac.decodeAudioData(ab, res, rej); if (p && p.then) p.then(res, rej); }); }).then(function (d) {
      buf = d; playB.disabled = saveB.disabled = false; setSel(0, Math.min(30, d.duration));
    }).catch(function () { buf = null; info.textContent = 'Sorry, this browser cannot read that file. Try MP3, M4A or WAV.'; draw(); });
  }
  function render() {
    var sr = buf.sampleRate, n = Math.floor((b - a) * sr), off = new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(Math.min(2, buf.numberOfChannels), n, sr);
    var s = off.createBufferSource(), g = off.createGain(); s.buffer = buf; s.connect(g); g.connect(off.destination);
    var v = +vol.value, fi = Math.min(+fin.value, (b - a) / 2), fo = Math.min(+fout.value, (b - a) / 2), dur = b - a;
    g.gain.setValueAtTime(fi ? 0.0001 : v, 0); if (fi) g.gain.linearRampToValueAtTime(v, fi);
    if (fo) { g.gain.setValueAtTime(v, dur - fo); g.gain.linearRampToValueAtTime(0.0001, dur); }
    s.start(0, a, dur); return off.startRendering ? new Promise(function (res) { var p = off.startRendering(); if (p && p.then) p.then(res); else off.oncomplete = function (e) { res(e.renderedBuffer); }; }) : null;
  }
  function wav(ab) {
    var ch = ab.numberOfChannels, sr = ab.sampleRate, n = ab.length, out = new DataView(new ArrayBuffer(44 + n * ch * 2)), p = 0;
    function s(str) { for (var i = 0; i < str.length; i++) out.setUint8(p++, str.charCodeAt(i)); } function u32(v) { out.setUint32(p, v, true); p += 4; } function u16(v) { out.setUint16(p, v, true); p += 2; }
    s('RIFF'); u32(36 + n * ch * 2); s('WAVE'); s('fmt '); u32(16); u16(1); u16(ch); u32(sr); u32(sr * ch * 2); u16(ch * 2); u16(16); s('data'); u32(n * ch * 2);
    var data = []; for (var c = 0; c < ch; c++) data.push(ab.getChannelData(c));
    for (var i = 0; i < n; i++) for (c = 0; c < ch; c++) { var v = Math.max(-1, Math.min(1, data[c][i])); out.setInt16(p, v < 0 ? v * 0x8000 : v * 0x7fff, true); p += 2; }
    return new Blob([out], { type: 'audio/wav' });
  }
  function stopPlay() { if (src) { try { src.stop(); } catch (e) {} src = null; } cancelAnimationFrame(raf); playB.textContent = '▶ Play selection'; draw(); }
  function play() {
    if (src) { stopPlay(); return; }
    saveB.disabled = true; render().then(function (r) {
      saveB.disabled = false; if (ac.state === 'suspended') ac.resume();
      src = ac.createBufferSource(); src.buffer = r; src.connect(ac.destination); src.start(); playStart = ac.currentTime; playB.textContent = '■ Stop';
      src.onended = stopPlay;
      (function loop() { if (!src) return; draw(a + ac.currentTime - playStart); raf = requestAnimationFrame(loop); })();
    });
  }
  function save() {
    saveB.disabled = true; info.textContent = 'Making your file…';
    render().then(function (r) { var blob = wav(r); KP.download(blob, name + '-cut.wav'); info.textContent = 'Saved ' + name + '-cut.wav (' + KP.bytes(blob.size) + ', ' + t(b - a) + ').'; saveB.disabled = false; });
  }
  root.appendChild(KP.drop({ accept: 'audio/*,video/mp4,.mp3,.m4a,.wav,.ogg,.aac,.flac,.opus', label: 'Choose a song or audio file', onfiles: open }));
  root.appendChild(info); root.appendChild(cv);
  root.appendChild(h('small', { text: 'Drag on the waveform to move the nearest gold marker, or type exact start and end times in seconds.' }));
  root.appendChild(h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(150px,1fr))', gap: '10px', marginTop: '10px' } }, [KP.field('Start (s)', sIn), KP.field('End (s)', eIn), KP.field('Quick length', preset), KP.field('Fade in', fin), KP.field('Fade out', fout), KP.field('Volume', vol)]));
  root.appendChild(KP.row([playB, saveB]));
  draw();
});
