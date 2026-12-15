KP.mount(function (root) {
  var h = KP.h;
  var q = KP.input({ type: 'range', min: 10, max: 95, value: 70 }), qv = h('b', { text: '70%' });
  var fmt = KP.select([['image/jpeg', 'JPG (smallest for photos)'], ['image/webp', 'WebP (modern, small)'], ['same', 'Keep same type']]);
  var maxW = KP.input({ type: 'number', min: 0, placeholder: 'e.g. 1920 (optional)' });
  var list = h('ul', { class: 'kp-list' }), sum = h('p');
  var files = [];
  q.addEventListener('input', function () { qv.textContent = q.value + '%'; });
  async function work() {
    list.innerHTML = ''; var before = 0, after = 0;
    for (const f of files) {
      var li = h('li', {}, [h('span', { text: f.name + ' — working…' })]); list.appendChild(li);
      try {
        var r = await KP.img.load(f), w = r.w, hh = r.h, mw = KP.num(maxW.value);
        if (mw > 0 && w > mw) { hh = hh * mw / w; w = mw; }
        var type = fmt.value === 'same' ? (f.type === 'image/png' ? 'image/png' : f.type === 'image/webp' ? 'image/webp' : 'image/jpeg') : fmt.value;
        var c = KP.img.draw(r.img, w, hh, type === 'image/jpeg' ? '#fff' : null);
        var b = await KP.img.blob(c, type, q.value / 100);
        URL.revokeObjectURL(r.url);
        var best = b.size < f.size || fmt.value !== 'same' ? b : f;
        before += f.size; after += best.size;
        var name = KP.img.base(f.name) + '-compressed.' + (best === f ? f.name.split('.').pop() : KP.img.ext(type));
        var pct = Math.round((1 - best.size / f.size) * 100);
        li.innerHTML = '';
        li.appendChild(h('span', { text: f.name + ': ' + KP.bytes(f.size) + ' → ' + KP.bytes(best.size) + ' (' + (pct >= 0 ? '−' + pct : '+' + (-pct)) + '%)' }));
        li.appendChild(KP.btn('Download', function () { KP.download(best, name); }));
      } catch (e) { li.innerHTML = ''; li.appendChild(h('span', { class: 'kp-err', text: e.message })); }
    }
    if (before) sum.innerHTML = '<b>Total: ' + KP.bytes(before) + ' → ' + KP.bytes(after) + ' (saved ' + Math.max(0, Math.round((1 - after / before) * 100)) + '%)</b>';
  }
  root.appendChild(KP.drop({ accept: 'image/*', multiple: true, label: 'Choose images or drop them here', onfiles: function (fs) { files = fs; work(); } }));
  root.appendChild(KP.row([KP.field('Quality', q, 'Lower = smaller file'), qv, KP.field('Save as', fmt), KP.field('Max width (px)', maxW)]));
  root.appendChild(KP.btn('Compress again with these settings', function () { if (files.length) work(); }, 'ghost'));
  root.appendChild(list); root.appendChild(sum);
});
