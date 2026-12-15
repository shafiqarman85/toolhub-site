KP.mount(function (root) {
  var h = KP.h, today = new Date().toISOString().slice(0, 10);
  var a = KP.input({ type: 'date', value: today }), b = KP.input({ type: 'date' });
  var incl = h('input', { type: 'checkbox' }), out = KP.out();
  var base = KP.input({ type: 'date', value: today }), addN = KP.input({ type: 'number', value: 30 }), addU = KP.select([['d', 'days'], ['w', 'weeks'], ['m', 'months'], ['y', 'years']]), addOut = h('div', { class: 'kp-big', style: { fontSize: '1.4rem' } });
  function run() {
    out.innerHTML = '';
    if (a.value && b.value) {
      var x = new Date(a.value + 'T00:00:00'), y = new Date(b.value + 'T00:00:00'), sign = 1;
      if (y < x) { var t = x; x = y; y = t; sign = -1; }
      var days = Math.round((y - x) / 864e5) + (incl.checked ? 1 : 0);
      var wd = 0, d = new Date(x); var end = new Date(y); if (incl.checked) end.setDate(end.getDate() + 1);
      while (d < end) { var g = d.getDay(); if (g !== 0 && g !== 6) wd++; d.setDate(d.getDate() + 1); }
      var yy = y.getFullYear() - x.getFullYear(), mm = y.getMonth() - x.getMonth(), dd = y.getDate() - x.getDate();
      if (dd < 0) { mm--; dd += new Date(y.getFullYear(), y.getMonth(), 0).getDate(); } if (mm < 0) { yy--; mm += 12; }
      out.appendChild(h('div', { class: 'kp-big', text: KP.fmt(days, 0) + ' days' + (sign < 0 ? ' (end is before start)' : '') }));
      out.appendChild(h('p', { text: yy + ' years, ' + mm + ' months, ' + dd + ' days · ' + KP.fmt(days / 7, 1) + ' weeks · ' + wd + ' weekdays (Mon–Fri)' }));
    }
    if (base.value) {
      var r = new Date(base.value + 'T00:00:00'), n = parseInt(addN.value, 10) || 0;
      if (addU.value === 'd') r.setDate(r.getDate() + n); if (addU.value === 'w') r.setDate(r.getDate() + 7 * n);
      if (addU.value === 'm') r.setMonth(r.getMonth() + n); if (addU.value === 'y') r.setFullYear(r.getFullYear() + n);
      addOut.textContent = r.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    }
  }
  root.addEventListener('input', run); root.addEventListener('change', run);
  root.appendChild(h('h3', { text: 'Days between two dates' }));
  root.appendChild(KP.row([KP.field('Start date', a), KP.field('End date', b)]));
  root.appendChild(h('label', {}, [incl, ' Count the end date too']));
  root.appendChild(out);
  root.appendChild(h('h3', { text: 'Add or subtract time from a date' }));
  root.appendChild(KP.row([KP.field('Date', base), KP.field('Add (use minus to subtract)', addN), KP.field('Unit', addU)]));
  root.appendChild(addOut); run();
});
