KP.mount(function (root) {
  var h = KP.h, img = null, file = null;
  var cv = h('canvas', { class: 'kp-thumb', style: { maxWidth: '100%', width: '520px', display: 'block', margin: '10px auto', borderRadius: '10px' } });
  var top = KP.input({ value: 'WHEN THE CODE WORKS', placeholder: 'Top text' }), bot = KP.input({ value: 'ON THE FIRST TRY', placeholder: 'Bottom text' });
  var size = KP.input({ type: 'range', min: 4, max: 16, value: 9 }), color = KP.input({ type: 'color', value: '#ffffff' }), stroke = KP.input({ type: 'color', value: '#000000' });
  var caps = h('input', { type: 'checkbox', checked: true }), bg = KP.input({ type: 'color', value: '#1f9e93' });
  var font = KP.select([['Impact, "Arial Black", sans-serif', 'Impact / bold'], ['Arial, sans-serif', 'Arial'], ['"Comic Sans MS", "Comic Neue", cursive', 'Comic'], ['Georgia, serif', 'Serif'], ['"Noto Sans Bengali", "Hind Siliguri", sans-serif', 'Bangla (বাংলা)']]);
  function wrap(x, text, maxW) {
    var words = text.split(/\s+/), lines = [], line = '';
    words.forEach(function (w) { var t = line ? line + ' ' + w : w; if (x.measureText(t).width > maxW && line) { lines.push(line); line = w; } else line = t; });
    if (line) lines.push(line); return lines;
  }
  function draw() {
    var W = img ? Math.min(1200, img.w) : 800, H = img ? Math.round(W * img.h / img.w) : 800;
    cv.width = W; cv.height = H; var x = cv.getContext('2d');
    if (img) x.drawImage(img.img, 0, 0, W, H); else { x.fillStyle = bg.value; x.fillRect(0, 0, W, H); }
    var fs = Math.round(W * size.value / 100); x.font = 'bold ' + fs + 'px ' + font.value; x.textAlign = 'center';
    x.fillStyle = color.value; x.strokeStyle = stroke.value; x.lineWidth = Math.max(2, fs / 9); x.lineJoin = 'round';
    function put(t, fromTop) {
      t = caps.checked ? t.toUpperCase() : t; if (!t.trim()) return;
      var lines = wrap(x, t, W * 0.92), lh = fs * 1.1;
      lines.forEach(function (l, i) {
        var y = fromTop ? fs + 10 + i * lh : H - 16 - (lines.length - 1 - i) * lh;
        x.textBaseline = 'alphabetic'; x.strokeText(l, W / 2, y); x.fillText(l, W / 2, y);
      });
    }
    put(top.value, true); put(bot.value, false);
  }
  [top, bot, size, color, stroke, caps, bg, font].forEach(function (e) { e.addEventListener('input', draw); e.addEventListener('change', draw); });
  root.appendChild(KP.drop({ accept: 'image/*', label: 'Choose your own picture (or use a plain colour below)', onfiles: async function (fs) {
    file = fs[0]; try { img = await KP.img.load(file); } catch (e) { alert(e.message); return; } draw();
  } }));
  root.appendChild(KP.row([KP.field('Top text', top), KP.field('Bottom text', bot)]));
  root.appendChild(KP.row([KP.field('Text size', size), KP.field('Font', font), KP.field('Text colour', color), KP.field('Outline', stroke), KP.field('Background (no picture)', bg)]));
  root.appendChild(h('label', {}, [caps, ' UPPER CASE']));
  root.appendChild(cv);
  root.appendChild(KP.row([
    KP.btn('⬇ Download PNG', function () { cv.toBlob(function (b) { KP.download(b, (file ? KP.img.base(file.name) : 'meme') + '-meme.png'); }, 'image/png'); }),
    KP.btn('⬇ Download JPG', function () { cv.toBlob(function (b) { KP.download(b, (file ? KP.img.base(file.name) : 'meme') + '-meme.jpg'); }, 'image/jpeg', 0.9); }, 'ghost'),
    KP.btn('Remove picture', function () { img = null; file = null; draw(); }, 'ghost')
  ]));
  root.appendChild(h('p', { class: 'kp-note', text: 'Use your own photos or pictures you have permission to use. Your image never leaves your device.' }));
  draw();
});
