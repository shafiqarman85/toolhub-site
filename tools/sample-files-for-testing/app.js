KP.mount(function (root) {
  var h = KP.h;
  var FN = ['Ayesha', 'Rahim', 'Emma', 'Liam', 'Fatima', 'Noah', 'Sofia', 'Arjun', 'Mia', 'Omar', 'Chloe', 'Tanvir', 'Lucas', 'Nadia', 'Ethan', 'Priya'], LN = ['Rahman', 'Smith', 'Khan', 'Garcia', 'Ahmed', 'Müller', 'Rossi', 'Das', 'Brown', 'Hossain', 'Martin', 'Silva'];
  var CITY = ['Dhaka', 'London', 'Berlin', 'Toronto', 'Sydney', 'Chattogram', 'Paris', 'Madrid', 'New York', 'Dubai'];
  function rng(seed) { return function () { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; }; }
  function people(n) { var r = rng(42), out = []; for (var i = 1; i <= n; i++) { var f = FN[Math.floor(r() * FN.length)], l = LN[Math.floor(r() * LN.length)]; out.push({ id: i, first_name: f, last_name: l, email: (f + '.' + l).toLowerCase().normalize('NFD').replace(/[^a-z.]/g, '') + i + '@example.com', city: CITY[Math.floor(r() * CITY.length)], age: 18 + Math.floor(r() * 60), joined: new Date(Date.UTC(2020, 0, 1) + Math.floor(r() * 2000) * 864e5).toISOString().slice(0, 10), score: Math.round(r() * 10000) / 100, active: r() > 0.3 }); } return out; }
  function card(icon, title, desc, controls, make) {
    var st = h('small', { class: 'kp-note' });
    return h('div', { class: 'kp-box' }, [h('b', { text: icon + ' ' + title }), h('p', { text: desc, style: { margin: '4px 0 8px' } }), KP.row(controls.concat([KP.btn('⬇ Download', function () { try { var r = make(); Promise.resolve(r).then(function (x) { if (!x) return; KP.download(x[0], x[1]); st.textContent = x[1] + ' · ' + KP.bytes(x[0].size); }); } catch (e) { st.textContent = e.message; } })])), st]);
  }
  function num(v, max) { var n = Math.round(KP.num(v)); if (!(n > 0)) throw new Error('Type a number above 0.'); if (n > max) throw new Error('The most is ' + KP.fmt(max, 0) + '.'); return n; }
  // CSV / JSON / XML / TXT
  var rowsN = KP.input({ type: 'number', value: 100, min: 1, style: { maxWidth: '120px' }, 'aria-label': 'Rows' });
  var dataFmt = KP.select([['csv', 'CSV'], ['json', 'JSON'], ['xml', 'XML'], ['tsv', 'TSV'], ['sql', 'SQL INSERT']]);
  function dataFile() {
    var n = num(rowsN.value, 100000), p = people(n), k = Object.keys(p[0]), f = dataFmt.value, s;
    if (f === 'json') s = JSON.stringify(p, null, 2);
    else if (f === 'xml') s = '<?xml version="1.0" encoding="UTF-8"?>\n<people>\n' + p.map(function (r) { return '  <person>' + k.map(function (x) { return '<' + x + '>' + r[x] + '</' + x + '>'; }).join('') + '</person>'; }).join('\n') + '\n</people>\n';
    else if (f === 'sql') s = 'CREATE TABLE people (id INT PRIMARY KEY, first_name VARCHAR(50), last_name VARCHAR(50), email VARCHAR(100), city VARCHAR(50), age INT, joined DATE, score DECIMAL(5,2), active BOOLEAN);\n' + p.map(function (r) { return 'INSERT INTO people VALUES (' + k.map(function (x) { var v = r[x]; return typeof v === 'string' ? "'" + v.replace(/'/g, "''") + "'" : String(v).toUpperCase(); }).join(', ') + ');'; }).join('\n') + '\n';
    else { var sep = f === 'tsv' ? '\t' : ','; s = k.join(sep) + '\n' + p.map(function (r) { return k.map(function (x) { return r[x]; }).join(sep); }).join('\n') + '\n'; }
    return [new Blob([s], { type: { json: 'application/json', xml: 'application/xml', csv: 'text/csv' }[f] || 'text/plain' }), 'sample-' + n + '-rows.' + f];
  }
  // images
  var imgW = KP.input({ type: 'number', value: 1920, style: { maxWidth: '100px' }, 'aria-label': 'Width' }), imgH = KP.input({ type: 'number', value: 1080, style: { maxWidth: '100px' }, 'aria-label': 'Height' }), imgF = KP.select([['image/png', 'PNG'], ['image/jpeg', 'JPG'], ['image/webp', 'WebP'], ['svg', 'SVG']]);
  function imageFile() {
    var w = num(imgW.value, 8000), hh = num(imgH.value, 8000), f = imgF.value, label = w + ' × ' + hh;
    if (f === 'svg') return [new Blob(['<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + hh + '" viewBox="0 0 ' + w + ' ' + hh + '"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1f9e93"/><stop offset="1" stop-color="#0b2b2f"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/><text x="50%" y="50%" fill="#fff" font-family="Arial" font-size="' + Math.round(Math.min(w, hh) / 8) + '" text-anchor="middle" dominant-baseline="middle">' + label + '</text></svg>'], { type: 'image/svg+xml' }), 'sample-' + w + 'x' + hh + '.svg'];
    var c = document.createElement('canvas'); c.width = w; c.height = hh; var x = c.getContext('2d'), g = x.createLinearGradient(0, 0, w, hh);
    g.addColorStop(0, '#1f9e93'); g.addColorStop(1, '#0b2b2f'); x.fillStyle = g; x.fillRect(0, 0, w, hh);
    x.strokeStyle = 'rgba(255,255,255,.18)'; var st = Math.max(20, Math.round(Math.min(w, hh) / 10)); for (var i = 0; i < w; i += st) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, hh); x.stroke(); } for (i = 0; i < hh; i += st) { x.beginPath(); x.moveTo(0, i); x.lineTo(w, i); x.stroke(); }
    x.fillStyle = '#fff'; x.font = 'bold ' + Math.round(Math.min(w, hh) / 8) + 'px Arial'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(label, w / 2, hh / 2);
    return new Promise(function (res) { c.toBlob(function (b) { res([b, 'sample-' + w + 'x' + hh + '.' + ({ 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp' }[f])]); }, f, 0.9); });
  }
  // PDF (hand-made, valid PDF 1.4)
  var pdfN = KP.input({ type: 'number', value: 3, min: 1, style: { maxWidth: '100px' }, 'aria-label': 'Pages' });
  function pdfFile() {
    var n = num(pdfN.value, 500), objs = [], kids = [];
    objs[1] = '<< /Type /Catalog /Pages 2 0 R >>'; objs[3] = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>';
    for (var i = 0; i < n; i++) {
      var pid = 4 + i * 2, cid = pid + 1, txt = 'BT /F1 36 Tf 72 720 Td (Sample PDF - page ' + (i + 1) + ' of ' + n + ') Tj ET BT /F1 14 Tf 72 680 Td (Made with the KitPearl sample file generator for testing uploads and viewers.) Tj ET 0.12 0.62 0.58 RG 4 w 60 60 492 680 re S';
      objs[pid] = '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 3 0 R >> >> /Contents ' + cid + ' 0 R >>';
      objs[cid] = '<< /Length ' + txt.length + ' >>\nstream\n' + txt + '\nendstream'; kids.push(pid + ' 0 R');
    }
    objs[2] = '<< /Type /Pages /Kids [' + kids.join(' ') + '] /Count ' + n + ' >>';
    var s = '%PDF-1.4\n', off = [];
    for (var k = 1; k < objs.length; k++) { off[k] = s.length; s += k + ' 0 obj\n' + objs[k] + '\nendobj\n'; }
    var xr = s.length; s += 'xref\n0 ' + objs.length + '\n0000000000 65535 f \n';
    for (k = 1; k < objs.length; k++) s += String(off[k]).padStart(10, '0') + ' 00000 n \n';
    s += 'trailer\n<< /Size ' + objs.length + ' /Root 1 0 R >>\nstartxref\n' + xr + '\n%%EOF\n';
    return [new Blob([s], { type: 'application/pdf' }), 'sample-' + n + '-pages.pdf'];
  }
  // audio
  var secs = KP.input({ type: 'number', value: 5, style: { maxWidth: '90px' }, 'aria-label': 'Seconds' }), hz = KP.select([[440, '440 Hz (A)'], [1000, '1 kHz test tone'], [261.63, '261.6 Hz (middle C)'], ['noise', 'White noise'], ['silence', 'Silence']]);
  function wavFile() {
    var s = num(secs.value, 600), sr = 44100, n = sr * s, b = new DataView(new ArrayBuffer(44 + n * 2)), p = 0;
    function w(str) { for (var i = 0; i < str.length; i++) b.setUint8(p++, str.charCodeAt(i)); } function u32(v) { b.setUint32(p, v, true); p += 4; } function u16(v) { b.setUint16(p, v, true); p += 2; }
    w('RIFF'); u32(36 + n * 2); w('WAVE'); w('fmt '); u32(16); u16(1); u16(1); u32(sr); u32(sr * 2); u16(2); u16(16); w('data'); u32(n * 2);
    for (var i = 0; i < n; i++) { var v = hz.value === 'silence' ? 0 : hz.value === 'noise' ? Math.random() * 2 - 1 : Math.sin(2 * Math.PI * hz.value * i / sr); b.setInt16(p, v * 0.5 * 32767, true); p += 2; }
    return [new Blob([b], { type: 'audio/wav' }), 'sample-' + (hz.value === 'noise' || hz.value === 'silence' ? hz.value : Math.round(hz.value) + 'hz') + '-' + s + 's.wav'];
  }
  // video
  var vs = KP.select([[3, '3 seconds'], [5, '5 seconds'], [10, '10 seconds']]), vst = h('span');
  function videoFile() {
    var c = document.createElement('canvas'); if (!window.MediaRecorder || !c.captureStream) throw new Error('This browser cannot make video files. Try Chrome, Edge or Firefox.');
    c.width = 640; c.height = 360; var x = c.getContext('2d'), types = ['video/webm;codecs=vp9', 'video/webm', 'video/mp4'].filter(function (t) { return MediaRecorder.isTypeSupported(t); });
    var mt = types[0] || '', rec = new MediaRecorder(c.captureStream(30), mt ? { mimeType: mt } : undefined), ch = [], t0 = performance.now(), dur = +vs.value * 1000;
    return new Promise(function (res) {
      rec.ondataavailable = function (e) { if (e.data.size) ch.push(e.data); };
      rec.onstop = function () { var type = (mt || 'video/webm').split(';')[0]; res([new Blob(ch, { type: type }), 'sample-video-' + vs.value + 's.' + (/mp4/.test(type) ? 'mp4' : 'webm')]); };
      rec.start();
      (function f() { var el = performance.now() - t0; x.fillStyle = '#0b2b2f'; x.fillRect(0, 0, 640, 360); x.fillStyle = '#1f9e93'; x.beginPath(); x.arc(320 + Math.sin(el / 400) * 220, 180, 40, 0, 7); x.fill(); x.fillStyle = '#fff'; x.font = 'bold 40px Arial'; x.textAlign = 'center'; x.fillText((el / 1000).toFixed(1) + ' s', 320, 320); if (el < dur) requestAnimationFrame(f); else rec.stop(); })();
    });
  }
  // exact size
  var sz = KP.input({ type: 'number', value: 5, style: { maxWidth: '100px' }, 'aria-label': 'Size' }), unit = KP.select([[1024 * 1024, 'MB'], [1024, 'KB'], [1, 'bytes'], [1024 * 1024 * 1024, 'GB']]), ext = KP.select([['bin', '.bin'], ['txt', '.txt'], ['dat', '.dat'], ['zip', '.zip (not a real zip)']]);
  function sizeFile() {
    var bytes = Math.round(KP.num(sz.value) * +unit.value); if (!(bytes > 0)) throw new Error('Type a size above 0.'); if (bytes > 2 * 1024 * 1024 * 1024) throw new Error('The most is 2 GB.');
    var parts = [], chunk = new Uint8Array(Math.min(bytes, 1048576)); if (ext.value === 'txt') chunk.fill(65); else for (var i = 0; i < chunk.length; i++) chunk[i] = (i * 31 + 7) & 255;
    for (var left = bytes; left > 0; left -= chunk.length) parts.push(left >= chunk.length ? chunk : chunk.subarray(0, left));
    return [new Blob(parts, { type: 'application/octet-stream' }), 'test-file-' + sz.value + (unit.selectedOptions[0].text === 'bytes' ? 'B' : unit.selectedOptions[0].text) + '.' + ext.value];
  }
  var grid = h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: '12px' } }, [
    card('📊', 'Sample data (CSV, JSON, XML, SQL)', 'Made-up people with names, @example.com emails, cities, ages, dates and scores.', [rowsN, h('span', { text: 'rows' }), dataFmt], dataFile),
    card('🖼️', 'Sample image', 'A gradient test image with a grid and its size written on it.', [imgW, h('span', { text: '×' }), imgH, imgF], imageFile),
    card('📄', 'Sample PDF', 'A small, valid PDF with numbered pages – for upload and viewer tests.', [pdfN, h('span', { text: 'pages' })], pdfFile),
    card('🔊', 'Sample audio (WAV)', 'A clean test tone, white noise or silence.', [secs, h('span', { text: 'seconds' }), hz], wavFile),
    card('🎬', 'Sample video', 'A moving test pattern with a timer, recorded in your browser (WebM or MP4).', [vs, vst], videoFile),
    card('📦', 'File of an exact size', 'Test upload limits with a dummy file of exactly the size you need.', [sz, unit, ext], sizeFile)]);
  root.appendChild(grid);
  root.appendChild(h('small', { text: 'All files are created on your device. The people in the sample data are invented, and the emails use example.com, a domain reserved for testing.' }));
});
