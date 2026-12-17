KP.mount(function (root) {
  var h = KP.h, data = [], fav = KP.store.get('baby-fav', []);
  var q = KP.input({ type: 'search', placeholder: 'Search a name or meaning (e.g. light, ফুল, Arif)…', 'aria-label': 'Search names' });
  var g = KP.select([['', 'Boys and girls'], ['m', '👦 Boys / ছেলে'], ['f', '👧 Girls / মেয়ে']]), o = KP.select([['', 'All origins'], ['Arabic', 'Arabic (Muslim names)'], ['Persian', 'Persian'], ['Hebrew / Arabic', 'Names of prophets (Hebrew / Arabic)'], ['Bangla (Sanskrit)', 'Bangla (Sanskrit)']]);
  var letters = h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: '4px', margin: '8px 0' } }), letter = '', count = h('p', { class: 'kp-note' }), list = h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(230px,1fr))', gap: '10px' } });
  var favBox = h('div', { class: 'kp-box', style: { display: 'none' } });
  function toggle(n) { var i = fav.indexOf(n); if (i >= 0) fav.splice(i, 1); else fav.push(n); KP.store.set('baby-fav', fav); draw(); }
  function card(r) {
    var on = fav.indexOf(r[0]) >= 0;
    return h('div', { class: 'kp-box', style: { margin: 0, position: 'relative', borderLeft: '4px solid ' + (r[2] === 'm' ? '#5b8cff' : '#e8467c') } }, [
      h('button', { type: 'button', text: on ? '♥' : '♡', 'aria-label': on ? 'Remove from shortlist' : 'Add to shortlist', title: 'Shortlist', onclick: function () { toggle(r[0]); }, style: { position: 'absolute', right: '10px', top: '8px', border: 0, background: 'none', fontSize: '1.4rem', color: '#e8467c', cursor: 'pointer' } }),
      h('div', {}, [h('b', { text: r[0], style: { fontSize: '1.2rem' } }), h('span', { text: '  ' + r[1], style: { fontSize: '1.1rem' } })]),
      h('div', { text: r[4] }), h('small', { class: 'kp-note', text: (r[2] === 'm' ? 'Boy' : 'Girl') + ' · ' + r[3] })]);
  }
  function draw() {
    var s = q.value.trim().toLowerCase(), r = data.filter(function (x) { if (g.value && x[2] !== g.value) return false; if (o.value && x[3] !== o.value) return false; if (letter && x[0][0].toUpperCase() !== letter) return false; return !s || (x[0] + ' ' + x[1] + ' ' + x[4]).toLowerCase().indexOf(s) >= 0; });
    list.innerHTML = ''; r.forEach(function (x) { list.appendChild(card(x)); });
    if (!r.length) list.appendChild(h('p', { text: 'No names found. Try another spelling or clear the filters.' }));
    count.textContent = r.length + ' of ' + data.length + ' names.';
    [].forEach.call(letters.children, function (b) { var a = b.textContent === (letter || 'All'); b.style.background = a ? 'var(--kp-acc)' : ''; b.style.color = a ? '#fff' : ''; });
    favBox.innerHTML = ''; favBox.style.display = fav.length ? '' : 'none';
    if (fav.length) { favBox.appendChild(h('b', { text: '♥ Your shortlist: ' })); favBox.appendChild(h('span', { text: fav.join(', ') + ' ' })); var cb = KP.btn('Copy', function () { KP.copy(fav.join(', '), cb); }, 'ghost'); favBox.appendChild(cb); favBox.appendChild(KP.btn('Clear', function () { fav = []; KP.store.set('baby-fav', fav); draw(); }, 'ghost')); }
  }
  function lettersUI() { letters.innerHTML = ''; var have = {}; data.forEach(function (x) { have[x[0][0].toUpperCase()] = 1; }); ['All'].concat(Object.keys(have).sort()).forEach(function (L) { letters.appendChild(h('button', { type: 'button', class: 'kp-btn ghost', text: L, style: { padding: '4px 10px', minWidth: '36px' }, onclick: function () { letter = L === 'All' ? '' : L; draw(); } })); }); }
  q.addEventListener('input', draw); g.addEventListener('change', draw); o.addEventListener('change', draw);
  root.appendChild(h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: '10px' } }, [q, g, o]));
  root.appendChild(letters); root.appendChild(favBox); root.appendChild(count); root.appendChild(list);
  root.appendChild(KP.row([KP.btn('⬇ CSV', function () { KP.download('\ufeffname,bangla,gender,origin,meaning\n' + data.map(function (x) { return x.map(function (c) { return /[",]/.test(c) ? '"' + c.replace(/"/g, '""') + '"' : c; }).join(','); }).join('\n'), 'baby-names-with-meanings.csv', 'text/csv'); }, 'ghost')]));
  root.appendChild(h('small', { text: 'List written by KitPearl and shared under CC0 (free to reuse). Many names have more than one meaning and several spellings; we show a short, common meaning. For a religious name, you may wish to ask an imam or a trusted scholar.' }));
  list.appendChild(h('p', { class: 'kp-loading', text: 'Loading names…' }));
  fetch(KP_ITEM.base + 'data.json').then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) { data = j.rows.sort(function (a, b) { return a[0].localeCompare(b[0]); }); lettersUI(); draw(); }).catch(function () { list.innerHTML = ''; list.appendChild(h('p', { class: 'kp-err', text: 'The names could not load. Please refresh the page.' })); });
});
