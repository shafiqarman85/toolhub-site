KP.mount(function (root) {
  var h = KP.h;
  var amt = KP.input({ type: 'number', min: 0, step: 'any', value: 500000 });
  var rate = KP.input({ type: 'number', min: 0, step: 'any', value: 9 });
  var yrs = KP.input({ type: 'number', min: 0, step: 'any', value: 5 });
  var per = KP.select([['y', 'Years'], ['m', 'Months']]);
  var out = KP.out(), sched = h('div');
  function run() {
    out.innerHTML = ''; sched.innerHTML = '';
    var P = KP.num(amt.value), R = KP.num(rate.value) / 12 / 100, N = Math.round(KP.num(yrs.value) * (per.value === 'y' ? 12 : 1));
    if (!(P > 0) || !(N > 0) || !(R >= 0)) return;
    var emi = R === 0 ? P / N : P * R * Math.pow(1 + R, N) / (Math.pow(1 + R, N) - 1);
    var total = emi * N, interest = total - P;
    out.appendChild(h('p', { text: 'Monthly payment (EMI)' }));
    out.appendChild(h('div', { class: 'kp-big', text: KP.fmt(emi, 2) }));
    var st = h('div', { class: 'kp-stats' });
    [[KP.fmt(P, 0), 'Loan amount'], [KP.fmt(interest, 0), 'Total interest'], [KP.fmt(total, 0), 'Total you pay'], [N, 'Number of payments']]
      .forEach(function (s) { st.appendChild(h('div', { class: 'kp-stat' }, [h('b', { text: s[0] }), h('span', { text: s[1] })])); });
    out.appendChild(st);
    var bar = h('div', { style: { display: 'flex', height: '14px', borderRadius: '8px', overflow: 'hidden' } }, [
      h('div', { style: { width: (P / total * 100) + '%', background: '#0e7c86' }, title: 'Principal' }),
      h('div', { style: { flex: 1, background: '#e3a857' }, title: 'Interest' })]);
    out.appendChild(bar);
    out.appendChild(h('small', { text: 'Teal = principal, gold = interest. Banks may add fees; check your loan offer for the exact figure.' }));
    var t = h('table', { class: 'kp-table' }, [h('tr', {}, ['Year', 'Principal paid', 'Interest paid', 'Balance left'].map(function (x) { return h('th', { text: x }); }))]);
    var bal = P, yp = 0, yi = 0;
    for (var i = 1; i <= N; i++) {
      var ip = bal * R, pp = emi - ip; bal = Math.max(0, bal - pp); yp += pp; yi += ip;
      if (i % 12 === 0 || i === N) { t.appendChild(h('tr', {}, [Math.ceil(i / 12), KP.fmt(yp, 0), KP.fmt(yi, 0), KP.fmt(bal, 0)].map(function (x) { return h('td', { text: x }); }))); yp = yi = 0; }
    }
    sched.appendChild(h('details', {}, [h('summary', { text: 'Show yearly repayment schedule' }), t]));
  }
  [amt, rate, yrs, per].forEach(function (e) { e.addEventListener('input', run); e.addEventListener('change', run); });
  root.appendChild(KP.row([KP.field('Loan amount', amt), KP.field('Interest rate (% per year)', rate)]));
  root.appendChild(KP.row([KP.field('Loan term', yrs), KP.field('Term in', per)]));
  root.appendChild(out); root.appendChild(sched); run();
});
