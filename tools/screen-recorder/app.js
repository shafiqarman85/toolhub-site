KP.mount(function (root) {
  var h = KP.h, md = navigator.mediaDevices;
  if (!md || !md.getDisplayMedia || !window.MediaRecorder) {
    root.appendChild(h('div', { class: 'kp-warn kp-box' }, [h('b', { text: 'Screen recording is not supported in this browser.' }), h('p', { text: 'Please open this page in Chrome, Edge, Firefox or Opera on a Windows, Mac, Linux or ChromeOS computer. Phones and tablets do not allow websites to record the screen – use the built-in screen recorder in your phone\'s quick settings instead.' })]));
    return;
  }
  var types = ['video/mp4;codecs=avc1,mp4a', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'].filter(function (t) { return MediaRecorder.isTypeSupported(t); });
  if (!types.length) types = ['video/webm'];
  var fmt = KP.select(types.map(function (t) { return [t, (/mp4/.test(t) ? 'MP4' : 'WebM') + ' (' + (t.split('codecs=')[1] || 'default') + ')']; }));
  var sys = h('input', { type: 'checkbox', checked: true }), mic = h('input', { type: 'checkbox' }), cam = h('input', { type: 'checkbox' });
  var quality = KP.select([[2500000, 'Standard (2.5 Mbps)'], [5000000, 'High (5 Mbps)'], [1000000, 'Small file (1 Mbps)']]);
  var delay = KP.select([[0, 'Start at once'], [3, '3-second countdown'], [5, '5-second countdown']]);
  var btn = KP.btn('● Start recording', start), stopB = KP.btn('■ Stop', stop, 'ghost'), pauseB = KP.btn('Pause', pause, 'ghost');
  stopB.disabled = pauseB.disabled = true;
  var clock = h('div', { class: 'kp-big', text: '00:00', style: { fontVariantNumeric: 'tabular-nums', fontSize: '2.4rem', fontWeight: 800 } });
  var status = h('p', { class: 'kp-note', 'aria-live': 'polite', text: 'Choose your options and press Start. Your browser will ask which screen, window or tab to share.' });
  var out = h('div'), streams = [], rec, chunks, t0, paused = 0, pauseAt = 0, timer, ac, camVid;
  function tick() { var s = Math.floor((Date.now() - t0 - paused) / 1000); clock.textContent = String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); }
  function cleanup() { streams.forEach(function (s) { s.getTracks().forEach(function (t) { t.stop(); }); }); streams = []; if (ac) { ac.close(); ac = null; } clearInterval(timer); if (camVid) { if (document.pictureInPictureElement) document.exitPictureInPicture().catch(function () {}); camVid.remove(); camVid = null; } }
  function start() {
    btn.disabled = true; out.innerHTML = '';
    md.getDisplayMedia({ video: { frameRate: 30 }, audio: sys.checked }).then(function (disp) {
      streams.push(disp);
      var extra = mic.checked || cam.checked ? md.getUserMedia({ audio: mic.checked, video: cam.checked ? { width: 320, height: 240 } : false }).catch(function () { status.textContent = 'Microphone/camera was blocked – recording the screen only.'; return null; }) : Promise.resolve(null);
      return extra.then(function (um) {
        if (um) streams.push(um);
        var tracks = [disp.getVideoTracks()[0]], aud = [disp, um].filter(function (s) { return s && s.getAudioTracks().length; });
        if (aud.length === 1) tracks.push(aud[0].getAudioTracks()[0]);
        else if (aud.length > 1) { ac = new (window.AudioContext || window.webkitAudioContext)(); var dst = ac.createMediaStreamDestination(); aud.forEach(function (s) { ac.createMediaStreamSource(s).connect(dst); }); tracks.push(dst.stream.getAudioTracks()[0]); }
        if (um && um.getVideoTracks().length) { // show the webcam in a floating picture-in-picture window, so it can be captured on screen
          camVid = h('video', { muted: true, playsinline: true, autoplay: true, style: { position: 'fixed', right: '16px', bottom: '16px', width: '200px', borderRadius: '50%', aspectRatio: '1', objectFit: 'cover', zIndex: 9999, boxShadow: '0 6px 20px #0008' } });
          camVid.srcObject = new MediaStream(um.getVideoTracks()); document.body.appendChild(camVid);
          camVid.play().then(function () { if (camVid.requestPictureInPicture) camVid.requestPictureInPicture().catch(function () {}); }).catch(function () {});
        }
        disp.getVideoTracks()[0].addEventListener('ended', function () { if (rec && rec.state !== 'inactive') stop(); });
        var n = +delay.value;
        (function cd() {
          if (n > 0) { clock.textContent = 'Starting in ' + n + '…'; n--; setTimeout(cd, 1000); return; }
          chunks = []; rec = new MediaRecorder(new MediaStream(tracks), { mimeType: fmt.value, videoBitsPerSecond: +quality.value });
          rec.ondataavailable = function (e) { if (e.data && e.data.size) chunks.push(e.data); };
          rec.onstop = finish; rec.start(1000);
          t0 = Date.now(); paused = 0; timer = setInterval(tick, 250); tick();
          stopB.disabled = pauseB.disabled = false; status.textContent = 'Recording… Press Stop here or "Stop sharing" in the browser bar when you are done.';
        })();
      });
    }).catch(function (e) { cleanup(); btn.disabled = false; status.textContent = e && e.name === 'NotAllowedError' ? 'Screen sharing was cancelled or blocked. Press Start to try again.' : 'Could not start recording: ' + (e && e.message || e); });
  }
  function pause() {
    if (!rec) return;
    if (rec.state === 'recording') { rec.pause(); pauseAt = Date.now(); clearInterval(timer); pauseB.textContent = 'Resume'; status.textContent = 'Paused.'; }
    else if (rec.state === 'paused') { rec.resume(); paused += Date.now() - pauseAt; timer = setInterval(tick, 250); pauseB.textContent = 'Pause'; status.textContent = 'Recording…'; }
  }
  function stop() { if (rec && rec.state !== 'inactive') rec.stop(); stopB.disabled = pauseB.disabled = true; pauseB.textContent = 'Pause'; }
  function finish() {
    cleanup(); btn.disabled = false;
    var type = fmt.value.split(';')[0], blob = new Blob(chunks, { type: type }), ext = /mp4/.test(type) ? 'mp4' : 'webm';
    var name = 'screen-recording-' + new Date().toISOString().slice(0, 19).replace(/[T:]/g, '-') + '.' + ext, url = URL.createObjectURL(blob);
    out.appendChild(h('video', { src: url, controls: true, style: { width: '100%', maxHeight: '60vh', borderRadius: '12px', background: '#000', marginTop: '10px' } }));
    out.appendChild(KP.row([KP.btn('⬇ Download ' + ext.toUpperCase() + ' (' + KP.bytes(blob.size) + ')', function () { KP.download(blob, name); })]));
    status.textContent = 'Done. Watch it below and download it. The video stays on your device until you close this page.';
  }
  root.appendChild(h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: '12px' } }, [KP.field('Format', fmt), KP.field('Quality', quality), KP.field('Start', delay)]));
  root.appendChild(KP.row([h('label', {}, [sys, ' Record tab/system sound']), h('label', {}, [mic, ' Record my microphone']), h('label', {}, [cam, ' Show my webcam (picture-in-picture)'])]));
  root.appendChild(KP.row([btn, pauseB, stopB])); root.appendChild(clock); root.appendChild(status); root.appendChild(out);
  root.appendChild(h('small', { text: 'Tip: system sound works best when you share a Chrome/Edge tab or the entire screen on Windows. macOS only shares tab audio.' }));
});
