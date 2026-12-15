KP.mount(function (root) {
  var h = KP.h, box = h('div', { class: 'kp-loading', text: 'Loading the list…' }); root.appendChild(box);
  fetch(KP_ITEM.base + 'data.json').then(function (r) { return r.json(); }).then(function (d) {
    root.innerHTML = '';
    var q = KP.input({ type: 'search', placeholder: 'Search software, e.g. video editor, PDF, password' }), cat = KP.select([['', 'All categories']].concat(Object.keys(d.categories).map(function (k) { return [k, d.categories[k]]; }))), os = KP.select([['', 'Any system'], ['Windows', 'Windows'], ['macOS', 'macOS'], ['Linux', 'Linux'], ['Android', 'Android'], ['iOS', 'iOS']]);
    var lic = KP.select([['', 'Any licence'], ['Open source', 'Open source only']]), grid = h('div', { class: 'kp-sw-grid' }), n = h('p', { class: 'kp-note' });
    var guess = /Win/.test(navigator.platform) ? 'Windows' : /Mac/.test(navigator.platform) ? 'macOS' : /Linux/.test(navigator.platform) && !/Android/.test(navigator.userAgent) ? 'Linux' : '';
    function draw() {
      var s = q.value.trim().toLowerCase(), list = d.items.filter(function (x) { return (!cat.value || x.category === cat.value) && (!os.value || x.platforms.indexOf(os.value) >= 0) && (!lic.value || x.licence === lic.value) && (!s || (x.name + ' ' + x.desc + ' ' + x.features.join(' ') + ' ' + d.categories[x.category]).toLowerCase().indexOf(s) >= 0); });
      n.textContent = list.length + ' programs · every link goes to the official website';
      grid.innerHTML = '';
      list.forEach(function (x) {
        grid.appendChild(h('div', { class: 'kp-sw' }, [
          h('div', { class: 'kp-sw-top' }, [h('b', { text: x.name }), h('span', { class: 'kp-tag', text: x.licence })]),
          h('p', { text: x.desc }), h('ul', {}, x.features.map(function (f) { return h('li', { text: f }); })),
          h('div', { class: 'kp-sw-os' }, x.platforms.map(function (p) { return h('span', { text: p }); })),
          h('a', { class: 'kp-btn', href: x.url, target: '_blank', rel: 'noopener', text: 'Official download ↗' })]));
      });
    }
    [q, cat, os, lic].forEach(function (e) { e.addEventListener('input', draw); e.addEventListener('change', draw); });
    if (guess) os.value = guess;
    root.appendChild(KP.card([q, KP.row([cat, os, lic]), n]));
    root.appendChild(grid);
    root.appendChild(h('p', { class: 'kp-note', text: 'Safety tip: download only from the official site above, avoid "download manager" buttons on other sites, and never use cracked or "pre-activated" software.' }));
    draw();
  }).catch(function () { box.textContent = 'Could not load the list. Please refresh the page.'; });
});
