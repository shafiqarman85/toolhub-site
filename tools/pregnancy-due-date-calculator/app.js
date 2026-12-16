KP.mount(function (root) {
  var h = KP.h, DAY = 864e5;
  var method = KP.select([['lmp', 'First day of last period'], ['conc', 'Conception date'], ['ivf3', 'IVF – day 3 embryo transfer'], ['ivf5', 'IVF – day 5 embryo transfer']]);
  var date = KP.input({ type: 'date' }), cyc = KP.input({ type: 'number', min: 20, max: 45, value: 28 }), cycBox = KP.field('Average cycle length (days)', cyc, 'Usually 28. Count from the first day of one period to the first day of the next.');
  var out = KP.out();
  function d0(s) { return new Date(s + 'T12:00:00'); }
  function f(d) { return d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' }); }
  function add(d, n) { return new Date(d.getTime() + n * DAY); }
  function run() {
    cycBox.style.display = method.value === 'lmp' ? '' : 'none'; out.innerHTML = '';
    if (!date.value) { out.appendChild(h('p', { class: 'kp-note', text: 'Choose a date to see the estimated due date.' })); return; }
    var d = d0(date.value), c = Math.min(45, Math.max(20, KP.num(cyc.value) || 28)), lmp;
    if (method.value === 'lmp') lmp = add(d, c - 28); else if (method.value === 'conc') lmp = add(d, -14); else if (method.value === 'ivf3') lmp = add(d, -17); else lmp = add(d, -19);
    var due = add(lmp, 280), today = new Date(); today.setHours(12, 0, 0, 0);
    var ga = Math.floor((today - lmp) / DAY), wk = Math.floor(ga / 7), dy = ga % 7;
    out.appendChild(h('div', { class: 'kp-big', text: f(due) }));
    out.appendChild(h('p', { text: 'Estimated due date (40 weeks from the adjusted first day of the last period).' }));
    if (ga >= 0 && ga <= 300) {
      var tri = wk < 14 ? '1st trimester' : wk < 28 ? '2nd trimester' : '3rd trimester', left = Math.round((due - today) / DAY);
      out.appendChild(h('div', { class: 'kp-stats' }, [
        h('div', { class: 'kp-stat' }, [h('b', { text: wk + 'w ' + dy + 'd' }), h('span', { text: 'Pregnant today' })]),
        h('div', { class: 'kp-stat' }, [h('b', { text: tri }), h('span', { text: 'Stage' })]),
        h('div', { class: 'kp-stat' }, [h('b', { text: left >= 0 ? left : 0 }), h('span', { text: 'Days to go' })])]));
      out.appendChild(h('div', { class: 'kp-meter' }, [h('div', { class: 'kp-meter-bar', style: { width: Math.min(100, ga / 2.8) + '%' } })]));
    } else if (ga < 0) out.appendChild(h('p', { text: 'This date is in the future, so the pregnancy has not started by this calculation.' }));
    var ms = [['Positive home test possible', 4 * 7], ['End of 1st trimester', 13 * 7 + 6], ['Mid-pregnancy scan (about)', 20 * 7], ['3rd trimester starts', 28 * 7], ['Full term begins', 37 * 7], ['Due date', 280], ['Two weeks past due', 294]];
    var tb = h('table', { class: 'kp-table' }, [h('tr', {}, [h('th', { text: 'Milestone' }), h('th', { text: 'Week' }), h('th', { text: 'Date' })])]);
    ms.forEach(function (m) { tb.appendChild(h('tr', {}, [h('td', { text: m[0] }), h('td', { text: Math.floor(m[1] / 7) + 'w' + (m[1] % 7 ? ' ' + m[1] % 7 + 'd' : '') }), h('td', { text: f(add(lmp, m[1])) })])); });
    out.appendChild(tb);
    out.appendChild(h('small', { text: 'Estimate only. Only about 1 in 20 babies arrive on the due date; most come between 37 and 42 weeks. Your doctor or midwife may change the date after an ultrasound scan. This tool is not medical advice.' }));
  }
  [method, date, cyc].forEach(function (e) { e.addEventListener('input', run); e.addEventListener('change', run); });
  root.appendChild(KP.row([KP.field('Calculate from', method), KP.field('Date', date)])); root.appendChild(cycBox); root.appendChild(out);
  run();
});
