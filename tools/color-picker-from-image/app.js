KP.mount(function (root) {
  var h = KP.h, cv = h('canvas', { class: 'kp-cp-cv', 'aria-label': 'Your picture. Tap to pick a colour.' }), ctx = cv.getContext('2d', { willReadFrequently: true });
  var lens = h('canvas', { width: 110, height: 110, class: 'kp-cp-lens' }), lx = lens.getContext('2d');
  var sw = h('div', { class: 'kp-cp-sw' }), vals = h('div', { class: 'kp-cp-vals' }), pal = h('div', { class: 'kp-cp-pal' }), saved = h('div', { class: 'kp-cp-pal' });
  var hist = KP.store.get('cp-saved', []), loaded = false, cur = null;
  function hex(r, g, b) { return '#' + [r, g, b].map(function (x) { return ('0' + x.toString(16)).slice(-2); }).join('').toUpperCase(); }
  function hsl(r, g, b) {
    r /= 255; g /= 255; b /= 255; var mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, s = 0, hh = 0, d = mx - mn;
    if (d) { s = l > .5 ? d / (2 - mx - mn) : d / (mx + mn); hh = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; hh *= 60; }
    return 'hsl(' + Math.round(hh) + ', ' + Math.round(s * 100) + '%, ' + Math.round(l * 100) + '%)';
  }
  function cmyk(r, g, b) { var k = 1 - Math.max(r, g, b) / 255; if (k >= 1) return 'cmyk(0%, 0%, 0%, 100%)'; var f = function (x) { return Math.round((1 - x / 255 - k) / (1 - k) * 100) + '%'; }; return 'cmyk(' + f(r) + ', ' + f(g) + ', ' + f(b) + ', ' + Math.round(k * 100) + '%)'; }
  function set(c) {
    cur = c; var x = hex(c[0], c[1], c[2]); sw.style.background = x;
    sw.style.color = (c[0] * .299 + c[1] * .587 + c[2] * .114) > 150 ? '#111' : '#fff'; sw.textContent = x;
    vals.innerHTML = '';
    [['HEX', x], ['RGB', 'rgb(' + c.join(', ') + ')'], ['HSL', hsl(c[0], c[1], c[2])], ['CMYK', cmyk(c[0], c[1], c[2])]].forEach(function (p) {
      var b = KP.btn('Copy', null, 'ghost'); b.onclick = function () { KP.copy(p[1], b); };
      vals.appendChild(h('div', { class: 'kp-cp-v' }, [h('b', { text: p[0] }), h('code', { text: p[1] }), b]));
    });
  }
  function at(ev) {
    var r = cv.getBoundingClientRect(), t = ev.touches ? ev.touches[0] : ev;
    var x = Math.floor((t.clientX - r.left) / r.width * cv.width), y = Math.floor((t.clientY - r.top) / r.height * cv.height);
    return [Math.max(0, Math.min(cv.width - 1, x)), Math.max(0, Math.min(cv.height - 1, y))];
  }
  function pick(ev, keep) {
    if (!loaded) return; var p = at(ev), d = ctx.getImageData(p[0], p[1], 1, 1).data;
    lx.imageSmoothingEnabled = false; lx.clearRect(0, 0, 110, 110); lx.drawImage(cv, p[0] - 5, p[1] - 5, 11, 11, 0, 0, 110, 110);
    lx.strokeStyle = '#fff'; lx.lineWidth = 2; lx.strokeRect(50, 50, 10, 10); lx.strokeStyle = '#000'; lx.lineWidth = 1; lx.strokeRect(49, 49, 12, 12);
    set([d[0], d[1], d[2]]);
    if (keep) addSaved(hex(d[0], d[1], d[2]));
  }
  function chip(x, onclick) { return h('button', { type: 'button', class: 'kp-cp-chip', style: { background: x }, title: x, 'aria-label': x, onclick: onclick }); }
  function addSaved(x) { hist = [x].concat(hist.filter(function (y) { return y !== x; })).slice(0, 16); KP.store.set('cp-saved', hist); drawSaved(); }
  function drawSaved() {
    saved.innerHTML = ''; if (!hist.length) { saved.appendChild(h('small', { text: 'Tap the picture to save colours here.' })); return; }
    hist.forEach(function (x) { saved.appendChild(chip(x, function () { var n = parseInt(x.slice(1), 16); set([n >> 16, (n >> 8) & 255, n & 255]); })); });
  }
  function palette() {
    // simple median-cut-like bucketing: quantize to 4 bits per channel, count, merge near colours
    var w = cv.width, hgt = cv.height, step = Math.max(1, Math.floor(Math.sqrt(w * hgt / 40000))), d = ctx.getImageData(0, 0, w, hgt).data, m = {};
    for (var y = 0; y < hgt; y += step) for (var x = 0; x < w; x += step) {
      var i = (y * w + x) * 4; if (d[i + 3] < 128) continue;
      var k = (d[i] >> 4) << 8 | (d[i + 1] >> 4) << 4 | (d[i + 2] >> 4);
      var e = m[k] || (m[k] = [0, 0, 0, 0]); e[0] += d[i]; e[1] += d[i + 1]; e[2] += d[i + 2]; e[3]++;
    }
    var list = Object.keys(m).map(function (k) { var e = m[k]; return [Math.round(e[0] / e[3]), Math.round(e[1] / e[3]), Math.round(e[2] / e[3]), e[3]]; }).sort(function (a, b) { return b[3] - a[3]; }), out = [];
    list.forEach(function (c) { if (out.length < 8 && out.every(function (o) { return Math.abs(o[0] - c[0]) + Math.abs(o[1] - c[1]) + Math.abs(o[2] - c[2]) > 60; })) out.push(c); });
    pal.innerHTML = '';
    out.forEach(function (c) { var x = hex(c[0], c[1], c[2]); pal.appendChild(h('div', { class: 'kp-cp-pc' }, [chip(x, function () { set(c.slice(0, 3)); addSaved(x); }), h('small', { text: x })])); });
  }
  function open(files) {
    KP.img.load(files[0]).then(function (o) {
      var max = 1600, s = Math.min(1, max / Math.max(o.w, o.h)); cv.width = Math.round(o.w * s); cv.height = Math.round(o.h * s);
      ctx.drawImage(o.img, 0, 0, cv.width, cv.height); URL.revokeObjectURL(o.url); loaded = true; area.style.display = '';
      var d = ctx.getImageData(cv.width >> 1, cv.height >> 1, 1, 1).data; set([d[0], d[1], d[2]]); palette();
    }, function (e) { alert(e.message); });
  }
  var down = false;
  cv.addEventListener('mousemove', function (e) { pick(e); });
  cv.addEventListener('click', function (e) { pick(e, true); });
  cv.addEventListener('touchstart', function (e) { down = true; pick(e); e.preventDefault(); }, { passive: false });
  cv.addEventListener('touchmove', function (e) { if (down) { pick(e); e.preventDefault(); } }, { passive: false });
  cv.addEventListener('touchend', function () { down = false; if (cur) addSaved(hex(cur[0], cur[1], cur[2])); });
  var area = h('div', { style: { display: 'none' } }, [
    h('div', { class: 'kp-cp' }, [h('div', { class: 'kp-cp-img' }, [cv]), h('div', { class: 'kp-cp-side' }, [h('div', { class: 'kp-row' }, [lens, sw]), vals])]),
    h('h3', { text: 'Main colours in this picture' }), pal
  ]);
  var eye = window.EyeDropper ? KP.btn('🎯 Pick from anywhere on screen', function () { new window.EyeDropper().open().then(function (r) { var n = parseInt(r.sRGBHex.slice(1), 16); set([n >> 16, (n >> 8) & 255, n & 255]); addSaved(r.sRGBHex.toUpperCase()); }, function () {}); }, 'ghost') : null;
  root.appendChild(KP.drop({ accept: 'image/*', label: 'Choose a photo or screenshot, or drop it here', onfiles: open }));
  if (eye) root.appendChild(KP.row([eye]));
  root.appendChild(area);
  root.appendChild(h('h3', { text: 'Saved colours' })); root.appendChild(saved);
  root.appendChild(KP.row([KP.btn('Copy all as HEX list', function (e) { KP.copy(hist.join('\n'), e.target); }, 'ghost'), KP.btn('Clear saved', function () { hist = []; KP.store.set('cp-saved', hist); drawSaved(); }, 'ghost')]));
  drawSaved();
});
