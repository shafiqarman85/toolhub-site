KP.mount(function (root) {
  var h = KP.h;
  var unit = KP.select([['m', 'Metric (kg, cm)'], ['i', 'US / UK (lb, ft, in)']]), sex = KP.select([['m', 'Male'], ['f', 'Female']]);
  var age = KP.input({ type: 'number', min: 15, max: 100, placeholder: 'e.g. 30' });
  var kg = KP.input({ type: 'number', min: 20, step: 'any', placeholder: 'e.g. 70' }), cm = KP.input({ type: 'number', min: 100, step: 'any', placeholder: 'e.g. 170' });
  var lb = KP.input({ type: 'number', min: 40, step: 'any', placeholder: 'e.g. 154' }), ft = KP.input({ type: 'number', min: 3, step: 1, placeholder: 'ft' }), inch = KP.input({ type: 'number', min: 0, step: 'any', placeholder: 'in' });
  var act = KP.select([['1.2', 'Sedentary – little or no exercise'], ['1.375', 'Light – exercise 1–3 days a week'], ['1.55', 'Moderate – exercise 3–5 days a week'], ['1.725', 'Active – hard exercise 6–7 days a week'], ['1.9', 'Very active – physical job or training twice a day']]); act.value = '1.375';
  var mBox = KP.row([KP.field('Weight (kg)', kg), KP.field('Height (cm)', cm)]), iBox = KP.row([KP.field('Weight (lb)', lb), KP.field('Height (feet)', ft), KP.field('Height (inches)', inch)]);
  var out = KP.out();
  function show() { mBox.style.display = unit.value === 'm' ? '' : 'none'; iBox.style.display = unit.value === 'i' ? '' : 'none'; run(); }
  function run() {
    out.innerHTML = '';
    var w, c, a = KP.num(age.value);
    if (unit.value === 'm') { w = KP.num(kg.value); c = KP.num(cm.value); } else { w = KP.num(lb.value) * 0.45359237; c = ((KP.num(ft.value) || 0) * 12 + (KP.num(inch.value) || 0)) * 2.54; }
    if (!(w > 20 && c > 100 && a >= 15 && a <= 100)) { out.appendChild(h('p', { class: 'kp-note', text: 'Enter your age (15–100), weight and height to see your daily calories.' })); return; }
    var bmr = 10 * w + 6.25 * c - 5 * a + (sex.value === 'm' ? 5 : -161), tdee = bmr * +act.value, floor = sex.value === 'm' ? 1500 : 1200;
    out.appendChild(h('div', { class: 'kp-stats' }, [h('div', { class: 'kp-stat' }, [h('b', { text: KP.fmt(Math.round(bmr), 0) }), h('span', { text: 'BMR – calories at complete rest' })]), h('div', { class: 'kp-stat' }, [h('b', { text: KP.fmt(Math.round(tdee), 0) }), h('span', { text: 'Calories a day to keep your weight' })])]));
    var rows = [['Lose about 0.5 kg (1 lb) a week', -500], ['Lose about 0.25 kg (½ lb) a week', -250], ['Keep your weight', 0], ['Gain about 0.25 kg (½ lb) a week', 250], ['Gain about 0.5 kg (1 lb) a week', 500]];
    var tb = h('table', { class: 'kp-table' }, [h('tr', {}, [h('th', { text: 'Goal' }), h('th', { text: 'Calories per day' })])]), low = false;
    rows.forEach(function (r) { var v = Math.round((tdee + r[1]) / 10) * 10, warn = v < floor; if (warn) low = true; tb.appendChild(h('tr', {}, [h('td', { text: r[0] }), h('td', { html: '<b>' + KP.fmt(v, 0) + '</b> kcal' + (warn ? ' ⚠️' : '') })])); });
    out.appendChild(tb);
    if (low) out.appendChild(h('p', { class: 'kp-warn', text: '⚠️ Many health services advise not eating fewer than about ' + floor + ' kcal a day without medical supervision. Choose a slower goal or talk to a doctor.' }));
    out.appendChild(h('p', { text: 'Rough split for ' + KP.fmt(Math.round(tdee), 0) + ' kcal: protein ' + Math.round(tdee * 0.2 / 4) + ' g · carbs ' + Math.round(tdee * 0.5 / 4) + ' g · fat ' + Math.round(tdee * 0.3 / 9) + ' g (20/50/30%).' }));
    out.appendChild(h('small', { text: 'Estimate only, using the Mifflin-St Jeor equation (Mifflin et al., 1990). Real needs vary from person to person. This is not medical advice; if you are pregnant, breastfeeding, under 18 or have a health condition, check with a doctor or dietitian.' }));
  }
  [age, kg, cm, lb, ft, inch].forEach(function (e) { e.addEventListener('input', run); });
  [sex, act].forEach(function (e) { e.addEventListener('change', run); }); unit.addEventListener('change', show);
  root.appendChild(KP.row([KP.field('Units', unit), KP.field('Sex', sex), KP.field('Age', age)]));
  root.appendChild(mBox); root.appendChild(iBox); root.appendChild(KP.field('Activity level', act)); root.appendChild(out);
  show();
});
