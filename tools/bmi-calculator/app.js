KP.mount(function (root) {
  var h = KP.h;
  var unit = KP.select([['m', 'Metric (kg, cm)'], ['i', 'US (lb, ft, in)']]);
  var kg = KP.input({ type: 'number', min: 1, step: 'any', placeholder: 'e.g. 70' });
  var cm = KP.input({ type: 'number', min: 1, step: 'any', placeholder: 'e.g. 170' });
  var lb = KP.input({ type: 'number', min: 1, step: 'any', placeholder: 'e.g. 154' });
  var ft = KP.input({ type: 'number', min: 0, step: 1, placeholder: 'ft' });
  var inch = KP.input({ type: 'number', min: 0, step: 'any', placeholder: 'in' });
  var mBox = KP.row([KP.field('Weight (kg)', kg), KP.field('Height (cm)', cm)]);
  var iBox = KP.row([KP.field('Weight (lb)', lb), KP.field('Height (feet)', ft), KP.field('Height (inches)', inch)]);
  var out = KP.out();
  function show() { mBox.style.display = unit.value === 'm' ? '' : 'none'; iBox.style.display = unit.value === 'i' ? '' : 'none'; run(); }
  function run() {
    out.innerHTML = '';
    var w, hm;
    if (unit.value === 'm') { w = KP.num(kg.value); hm = KP.num(cm.value) / 100; }
    else { w = KP.num(lb.value) * 0.45359237; hm = ((KP.num(ft.value) || 0) * 12 + (KP.num(inch.value) || 0)) * 0.0254; }
    if (!(w > 0) || !(hm > 0.3)) return;
    var bmi = w / (hm * hm);
    var cats = [[18.5, 'Underweight', '#3b82f6'], [25, 'Healthy weight', '#16a34a'], [30, 'Overweight', '#e3a857'], [Infinity, 'Obesity', '#dc2626']];
    var c = cats.filter(function (x) { return bmi < x[0]; })[0];
    out.appendChild(h('div', { class: 'kp-big', style: { color: c[2] }, text: 'BMI ' + bmi.toFixed(1) }));
    out.appendChild(h('p', { html: 'Category: <b>' + c[1] + '</b> (adult WHO ranges)' }));
    var lo = 18.5 * hm * hm, hi = 24.9 * hm * hm;
    var range = unit.value === 'm' ? lo.toFixed(1) + '–' + hi.toFixed(1) + ' kg' : (lo / 0.45359237).toFixed(0) + '–' + (hi / 0.45359237).toFixed(0) + ' lb';
    out.appendChild(h('p', { text: 'A healthy weight for your height is about ' + range + '.' }));
    out.appendChild(h('small', { text: 'BMI is a screening number, not a diagnosis. It does not apply the same way to children, pregnant women or very muscular people. Talk to a doctor about your health.' }));
  }
  [kg, cm, lb, ft, inch].forEach(function (e) { e.addEventListener('input', run); });
  unit.addEventListener('change', show);
  root.appendChild(KP.field('Units', unit)); root.appendChild(mBox); root.appendChild(iBox); root.appendChild(out);
  show();
});
