KP.mount(function (root) {
  var h = KP.h;
  var today = new Date().toISOString().slice(0, 10);
  var dob = KP.input({ type: 'date', max: today, value: KP.store.get('age-dob', '') });
  var at = KP.input({ type: 'date', value: today });
  var out = KP.out();
  function diff(a, b) {
    var y = b.getFullYear() - a.getFullYear(), m = b.getMonth() - a.getMonth(), d = b.getDate() - a.getDate();
    if (d < 0) { m--; d += new Date(b.getFullYear(), b.getMonth(), 0).getDate(); }
    if (m < 0) { y--; m += 12; }
    return [y, m, d];
  }
  function run() {
    out.innerHTML = '';
    if (!dob.value) return;
    KP.store.set('age-dob', dob.value);
    var a = new Date(dob.value + 'T00:00:00'), b = new Date((at.value || today) + 'T00:00:00');
    if (b < a) { out.appendChild(h('p', { class: 'kp-err', text: 'The second date must be after the date of birth.' })); return; }
    var r = diff(a, b), days = Math.round((b - a) / 864e5);
    out.appendChild(h('div', { class: 'kp-big', text: r[0] + ' years, ' + r[1] + ' months, ' + r[2] + ' days' }));
    var next = new Date(b.getFullYear(), a.getMonth(), a.getDate());
    if (next < b) next.setFullYear(b.getFullYear() + 1);
    var left = Math.round((next - b) / 864e5);
    var st = h('div', { class: 'kp-stats' });
    [[KP.fmt(r[0] * 12 + r[1], 0), 'Total months'], [KP.fmt(Math.floor(days / 7), 0), 'Total weeks'], [KP.fmt(days, 0), 'Total days'], [KP.fmt(days * 24, 0), 'Total hours'],
     [left === 0 ? '🎉 Today!' : left + ' days', 'Next birthday'], [a.toLocaleDateString(undefined, { weekday: 'long' }), 'Day you were born']]
      .forEach(function (s) { st.appendChild(h('div', { class: 'kp-stat' }, [h('b', { text: s[0] }), h('span', { text: s[1] })])); });
    out.appendChild(st);
  }
  [dob, at].forEach(function (e) { e.addEventListener('change', run); });
  root.appendChild(KP.row([KP.field('Date of birth', dob), KP.field('Age on this date', at)]));
  root.appendChild(KP.btn('Calculate age', run));
  root.appendChild(out); run();
});
