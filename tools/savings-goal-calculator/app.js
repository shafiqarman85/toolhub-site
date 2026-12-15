KP.mount(function (root) {
  var h = KP.h, goal = KP.input({ type: 'number', step: 'any', value: 500000 }), have = KP.input({ type: 'number', step: 'any', value: 50000 }), rate = KP.input({ type: 'number', step: 'any', value: 6 }), yrs = KP.input({ type: 'number', step: 'any', value: 3 });
  var monthly = KP.input({ type: 'number', step: 'any', value: 10000 }), o1 = h('div'), o2 = h('div');
  function run() {
    var G = KP.num(goal.value) || 0, S = KP.num(have.value) || 0, i = (KP.num(rate.value) || 0) / 1200, n = Math.round((KP.num(yrs.value) || 0) * 12);
    var fvS = S * Math.pow(1 + i, n), need = G - fvS, pm = n <= 0 ? NaN : (i ? need * i / (Math.pow(1 + i, n) - 1) : need / n);
    o1.innerHTML = ''; o1.appendChild(h('div', { class: 'kp-big', text: (pm <= 0 ? 'Goal already covered' : KP.fmt(pm, 0) + ' per month') }));
    o1.appendChild(h('p', { class: 'kp-note', text: 'Saving for ' + n + ' months at ' + rate.value + '% a year. Your current savings grow to ' + KP.fmt(fvS, 0) + '.' }));
    var m = KP.num(monthly.value) || 0, bal = S, k = 0;
    while (bal < G && k < 1200) { bal = bal * (1 + i) + m; k++; }
    o2.innerHTML = ''; o2.appendChild(h('div', { class: 'kp-big', text: k >= 1200 ? 'More than 100 years' : Math.floor(k / 12) + ' years ' + (k % 12) + ' months' }));
  }
  [goal, have, rate, yrs, monthly].forEach(function (e) { e.addEventListener('input', run); });
  root.appendChild(KP.card([KP.row([KP.field('Savings goal', goal), KP.field('Saved already', have), KP.field('Yearly interest %', rate), KP.field('Years to reach it', yrs)]), o1]));
  root.appendChild(KP.card([h('b', { text: 'Or: how long will it take if I save…' }), KP.field('Per month', monthly), o2]));
  run();
});
