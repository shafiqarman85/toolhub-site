KP.mount(function (root) {
  var h = KP.h;
  var fmt = KP.select([['image/jpeg', 'JPG'], ['image/png', 'PNG'], ['image/webp', 'WebP']]);
  var bg = KP.input({ type: 'color', value: '#ffffff' });
  var list = h('ul', { class: 'kp-list' });
  async function work(files) {
    list.innerHTML = '';
    for (const f of files) {
      var li = h('li', {}, [h('span', { text: f.name + ' — converting…' })]); list.appendChild(li);
      try {
        var r = await KP.img.load(f), type = fmt.value;
        var c = KP.img.draw(r.img, r.w, r.h, type === 'image/jpeg' ? bg.value : null);
        var b = await KP.img.blob(c, type, 0.92); URL.revokeObjectURL(r.url);
        var name = KP.img.base(f.name) + '.' + KP.img.ext(type);
        li.innerHTML = ''; li.appendChild(h('span', { text: f.name + ' → ' + name + ' (' + KP.bytes(b.size) + ')' }));
        li.appendChild(KP.btn('Download', function () { KP.download(b, name); }));
      } catch (e) { li.innerHTML = ''; li.appendChild(h('span', { class: 'kp-err', text: e.message })); }
    }
  }
  root.appendChild(KP.row([KP.field('Convert to', fmt), KP.field('Background for transparent areas (JPG only)', bg)]));
  root.appendChild(KP.drop({ accept: 'image/*', multiple: true, label: 'Choose images (JPG, PNG, WebP, GIF, BMP, SVG)', onfiles: work }));
  root.appendChild(list);
});
