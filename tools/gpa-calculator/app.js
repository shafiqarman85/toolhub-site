KP.mount(function (root) {
  var h = KP.h;
  var mode = KP.select([['ssc', 'SSC / HSC GPA (Bangladesh, out of 5)'], ['cgpa', 'University CGPA (credits, out of 4)']]);
  var box = h('div'), out = KP.out();
  function grade5(m) {
    if (m >= 80) return [5, 'A+']; if (m >= 70) return [4, 'A']; if (m >= 60) return [3.5, 'A-'];
    if (m >= 50) return [3, 'B']; if (m >= 40) return [2, 'C']; if (m >= 33) return [1, 'D']; return [0, 'F'];
  }
  function ssc() {
    box.innerHTML = '';
    var rows = h('div');
    function addRow(name, optional) {
      var n = KP.input({ value: name || '', placeholder: 'Subject' }), m = KP.input({ type: 'number', min: 0, max: 100, placeholder: 'Marks (0–100)' });
      var g = h('span', { class: 'kp-gr', text: '' });
      var r = KP.row([n, m, g]); r.dataset.opt = optional ? '1' : '';
      if (optional) r.insertBefore(h('b', { text: '4th: ' }), n);
      m.addEventListener('input', calc); rows.appendChild(r);
    }
    ['Bangla', 'English', 'Mathematics', 'ICT', 'Religion', 'Science / Business / Humanities 1', 'Group subject 2', 'Group subject 3'].forEach(function (s) { addRow(s); });
    addRow('Optional subject', true);
    function calc() {
      out.innerHTML = '';
      var pts = 0, cnt = 0, fail = false, opt = null, done = 0;
      [].forEach.call(rows.children, function (r) {
        var m = KP.num(r.querySelector('input[type=number]').value), gr = r.querySelector('.kp-gr');
        if (isNaN(m)) { gr.textContent = ''; return; }
        done++; var g = grade5(m); gr.textContent = g[1] + ' (' + g[0] + ')';
        if (r.dataset.opt) opt = g[0]; else { pts += g[0]; cnt++; if (g[0] === 0) fail = true; }
      });
      if (!cnt) return;
      var extra = opt != null ? Math.max(0, opt - 2) : 0;
      var gpa = fail ? 0 : Math.min(5, (pts + extra) / cnt);
      out.appendChild(h('div', { class: 'kp-big', text: 'GPA ' + gpa.toFixed(2) }));
      out.appendChild(h('p', { text: fail ? 'One compulsory subject is F, so the GPA is 0 (fail) under board rules.' : 'Based on ' + cnt + ' compulsory subjects' + (opt != null ? ' plus ' + extra + ' extra point(s) from the optional subject.' : '.') }));
      out.appendChild(h('small', { text: 'Grading: 80+ A+ (5), 70+ A (4), 60+ A- (3.5), 50+ B (3), 40+ C (2), 33+ D (1), below 33 F. Some boards use different rules for practical marks; always check your official result.' }));
    }
    box.appendChild(rows);
    box.appendChild(KP.btn('+ Add subject', function () { addRow(''); }, 'ghost'));
  }
  function cgpa() {
    box.innerHTML = '';
    var rows = h('div');
    var scale = [['4.00', 'A+ / A (4.00)'], ['3.75', 'A- (3.75)'], ['3.50', 'B+ (3.50)'], ['3.25', 'B (3.25)'], ['3.00', 'B- (3.00)'], ['2.75', 'C+ (2.75)'], ['2.50', 'C (2.50)'], ['2.25', 'D (2.25)'], ['0', 'F (0.00)']];
    function addRow() {
      var n = KP.input({ placeholder: 'Course' }), c = KP.input({ type: 'number', min: 0, step: 'any', value: 3, placeholder: 'Credits' }), g = KP.select(scale);
      [c, g].forEach(function (e) { e.addEventListener('input', calc); e.addEventListener('change', calc); });
      rows.appendChild(KP.row([n, c, g]));
    }
    function calc() {
      out.innerHTML = ''; var cr = 0, q = 0;
      [].forEach.call(rows.children, function (r) { var c = KP.num(r.querySelector('input[type=number]').value), g = KP.num(r.querySelector('select').value); if (c > 0) { cr += c; q += c * g; } });
      if (!cr) return;
      out.appendChild(h('div', { class: 'kp-big', text: 'CGPA ' + (q / cr).toFixed(2) }));
      out.appendChild(h('p', { text: 'Total credits: ' + cr + '. This uses the UGC Bangladesh uniform grading scale. Your university may differ slightly.' }));
    }
    for (var i = 0; i < 5; i++) addRow();
    box.appendChild(rows); box.appendChild(KP.btn('+ Add course', function () { addRow(); calc(); }, 'ghost')); calc();
  }
  mode.addEventListener('change', function () { out.innerHTML = ''; mode.value === 'ssc' ? ssc() : cgpa(); });
  root.appendChild(KP.field('Calculator type', mode)); root.appendChild(box); root.appendChild(out);
  ssc();
});
