KP.mount(function (root) {
  var h = KP.h, rec = null, chunks = [], stream = null, t0 = 0, timer = null, ac = null, an = null, raf = 0, n = 0;
  var time = h('div', { class: 'kp-big', text: '00:00' }), meter = h('div', { class: 'kp-meter' }, [h('div', { class: 'kp-meter-bar', style: { width: '0%', transition: 'none' } })]);
  var status = h('p', { text: 'Press Record and allow microphone access.' }), list = h('ul', { class: 'kp-list' });
  var echo = h('input', { type: 'checkbox', checked: true });
  var bRec = KP.btn('● Record', start), bPause = KP.btn('Pause', pause, 'ghost'), bStop = KP.btn('■ Stop', stop, 'ghost');
  function ok() { return navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder; }
  function mime() { var c = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg;codecs=opus']; for (var i = 0; i < c.length; i++) if (MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(c[i])) return c[i]; return ''; }
  function fmt(s) { s = Math.floor(s); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); }
  function btns(state) { bRec.disabled = state !== 'idle'; bPause.disabled = state === 'idle'; bStop.disabled = state === 'idle'; bPause.textContent = state === 'paused' ? 'Resume' : 'Pause'; }
  var elapsed = 0;
  function tick() { time.textContent = fmt(elapsed + (rec && rec.state === 'recording' ? (Date.now() - t0) / 1000 : 0)); }
  function level() { if (!an) return; var d = new Uint8Array(an.fftSize); an.getByteTimeDomainData(d); var m = 0; for (var i = 0; i < d.length; i++) m = Math.max(m, Math.abs(d[i] - 128)); meter.firstChild.style.width = Math.min(100, m / 1.28) + '%'; raf = requestAnimationFrame(level); }
  async function start() {
    if (!ok()) { status.textContent = 'Sorry, this browser cannot record audio. Try the latest Chrome, Edge, Firefox or Safari.'; return; }
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: echo.checked, noiseSuppression: echo.checked } }); }
    catch (e) { status.textContent = 'Microphone access was blocked. Allow the microphone in your browser settings and try again.'; return; }
    chunks = []; elapsed = 0; var m = mime(); rec = new MediaRecorder(stream, m ? { mimeType: m } : undefined);
    rec.ondataavailable = function (e) { if (e.data.size) chunks.push(e.data); };
    rec.onstop = save; rec.start(250); t0 = Date.now(); timer = setInterval(tick, 200);
    try { ac = new (window.AudioContext || window.webkitAudioContext)(); an = ac.createAnalyser(); an.fftSize = 512; ac.createMediaStreamSource(stream).connect(an); level(); } catch (e) {}
    status.textContent = 'Recording…'; btns('rec');
  }
  function pause() { if (!rec) return; if (rec.state === 'recording') { rec.pause(); elapsed += (Date.now() - t0) / 1000; status.textContent = 'Paused'; btns('paused'); } else { rec.resume(); t0 = Date.now(); status.textContent = 'Recording…'; btns('rec'); } }
  function stop() { if (!rec) return; if (rec.state === 'recording') elapsed += (Date.now() - t0) / 1000; rec.stop(); clearInterval(timer); cancelAnimationFrame(raf); meter.firstChild.style.width = '0%'; stream.getTracks().forEach(function (t) { t.stop(); }); if (ac) ac.close(); an = null; btns('idle'); status.textContent = 'Saved below. Recordings disappear when you close this page, so download the ones you want to keep.'; }
  function save() {
    var type = rec.mimeType || 'audio/webm', blob = new Blob(chunks, { type: type }), url = URL.createObjectURL(blob), ext = /mp4/.test(type) ? 'm4a' : /ogg/.test(type) ? 'ogg' : 'webm', name = 'recording-' + (++n) + '.' + ext, dur = fmt(elapsed);
    var li = h('li', {}, [h('div', { style: { flex: 1 } }, [h('b', { text: name + ' · ' + dur + ' · ' + KP.bytes(blob.size) }), h('audio', { controls: true, src: url, style: { width: '100%', marginTop: '6px' } })]),
      KP.btn('⬇', function () { KP.download(blob, name); }), KP.btn('✕', function () { URL.revokeObjectURL(url); li.remove(); }, 'ghost')]);
    list.insertBefore(li, list.firstChild);
  }
  root.appendChild(h('div', { style: { textAlign: 'center' } }, [time, meter, status]));
  root.appendChild(KP.row([bRec, bPause, bStop], 'kp-cta'));
  root.appendChild(h('label', {}, [echo, ' Reduce echo and background noise']));
  root.appendChild(list);
  root.appendChild(h('p', { class: 'kp-note', text: 'Recording happens on your device. Nothing is uploaded. Most browsers save WebM audio; Safari saves M4A. Both play in VLC and modern browsers.' }));
  btns('idle');
});
