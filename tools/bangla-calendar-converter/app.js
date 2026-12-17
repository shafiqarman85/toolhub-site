KP.mount(function (root) {
  // Revised Bangla calendar used officially in Bangladesh (2019 revision): year starts 14 April; Boishakh–Ashwin 31 days,
  // Kartik–Magh 30, Falgun 29 (30 when the Gregorian year it falls in is a leap year), Choitro 30.
  var h = KP.h, BN = '০১২৩৪৫৬৭৮৯';
  var M = ['বৈশাখ', 'জ্যৈষ্ঠ', 'আষাঢ়', 'শ্রাবণ', 'ভাদ্র', 'আশ্বিন', 'কার্তিক', 'অগ্রহায়ণ', 'পৌষ', 'মাঘ', 'ফাল্গুন', 'চৈত্র'];
  var ME = ['Boishakh', 'Joishtho', 'Asharh', 'Srabon', 'Bhadro', 'Ashwin', 'Kartik', 'Ogrohayon', 'Poush', 'Magh', 'Falgun', 'Choitro'];
  var SEA = [['গ্রীষ্ম', 'Summer (Grishmo)'], ['বর্ষা', 'Monsoon (Borsha)'], ['শরৎ', 'Autumn (Shorot)'], ['হেমন্ত', 'Late autumn (Hemonto)'], ['শীত', 'Winter (Sheet)'], ['বসন্ত', 'Spring (Boshonto)']];
  var DAY = ['রবিবার', 'সোমবার', 'মঙ্গলবার', 'বুধবার', 'বৃহস্পতিবার', 'শুক্রবার', 'শনিবার'];
  function bn(n) { return String(n).replace(/\d/g, function (d) { return BN[d]; }); }
  function leap(y) { return (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0; }
  function lens(by) { var L = [31, 31, 31, 31, 31, 31, 30, 30, 30, 30, leap(by + 594) ? 30 : 29, 30]; return L; }
  function utc(y, m, d) { return Date.UTC(y, m, d) / 864e5; }
  function toBangla(y, m, d) { // m 0-based Gregorian
    var by = (m > 3 || (m === 3 && d >= 14)) ? y - 593 : y - 594, start = utc(by + 593, 3, 14), n = utc(y, m, d) - start, L = lens(by), i = 0;
    while (n >= L[i]) { n -= L[i]; i++; }
    return { y: by, m: i, d: n + 1 };
  }
  function toGreg(by, bm, bd) { var L = lens(by), n = bd - 1; for (var i = 0; i < bm; i++) n += L[i]; var t = new Date((utc(by + 593, 3, 14) + n) * 864e5); return t; }
  function fmtB(b, wd) { return (wd != null ? DAY[wd] + ', ' : '') + bn(b.d) + ' ' + M[b.m] + ' ' + bn(b.y) + ' বঙ্গাব্দ'; }
  // ---- today ----
  var now = new Date(), tb = toBangla(now.getFullYear(), now.getMonth(), now.getDate());
  root.appendChild(h('div', { class: 'kp-box', style: { textAlign: 'center' } }, [h('small', { text: 'Today / আজ' }), h('div', { text: fmtB(tb, now.getDay()), style: { fontSize: '1.7rem', fontWeight: 800, margin: '4px 0' } }), h('div', { class: 'kp-note', text: ME[tb.m] + ' ' + tb.d + ', ' + tb.y + ' BS · ঋতু: ' + SEA[Math.floor(tb.m / 2)][0] + ' (' + SEA[Math.floor(tb.m / 2)][1] + ')' })]));
  // ---- English to Bangla ----
  var gd = KP.input({ type: 'date', value: (function () { var t = new Date(); return new Date(t - t.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); })() }), o1 = KP.out();
  function g2b() {
    var p = gd.value.split('-').map(Number); if (p.length < 3 || !p[0]) { o1.textContent = 'Choose a date.'; return; }
    var b = toBangla(p[0], p[1] - 1, p[2]), wd = new Date(Date.UTC(p[0], p[1] - 1, p[2])).getUTCDay(), s = SEA[Math.floor(b.m / 2)];
    o1.innerHTML = ''; o1.appendChild(h('div', { class: 'kp-big', text: fmtB(b, wd), style: { fontSize: '1.4rem', fontWeight: 800 } }));
    o1.appendChild(h('p', { text: b.d + ' ' + ME[b.m] + ' ' + b.y + ' (Bangabda) · ঋতু: ' + s[0] + ' – ' + s[1] }));
    var r = KP.btn('Copy', function () { KP.copy(fmtB(b, wd), r); }, 'ghost'); o1.appendChild(r);
  }
  gd.addEventListener('input', g2b);
  root.appendChild(h('h3', { text: 'English date → Bangla date (ইংরেজি থেকে বাংলা)' })); root.appendChild(KP.field('Gregorian date', gd)); root.appendChild(o1);
  // ---- Bangla to English ----
  var by = KP.input({ type: 'number', value: tb.y, min: 1, max: 3000 }), bm = KP.select(M.map(function (n, i) { return [i, n + ' (' + ME[i] + ')']; })), bd = KP.select([]), o2 = KP.out();
  bm.value = tb.m;
  function days() { var L = lens(+by.value || tb.y)[+bm.value], v = +bd.value || tb.d; bd.innerHTML = ''; for (var i = 1; i <= L; i++) bd.appendChild(h('option', { value: i, text: bn(i) + ' (' + i + ')' })); bd.value = Math.min(v, L); }
  function b2g() {
    var y = +by.value; if (!y) { o2.textContent = 'Type a Bangla year, e.g. 1433.'; return; }
    var t = toGreg(y, +bm.value, +bd.value), s = t.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
    o2.innerHTML = ''; o2.appendChild(h('div', { class: 'kp-big', text: s, style: { fontSize: '1.4rem', fontWeight: 800 } }));
    var r = KP.btn('Copy', function () { KP.copy(s, r); }, 'ghost'); o2.appendChild(r);
  }
  [by, bm].forEach(function (e) { e.addEventListener('input', function () { days(); b2g(); }); e.addEventListener('change', function () { days(); b2g(); }); }); bd.addEventListener('change', b2g);
  root.appendChild(h('h3', { text: 'Bangla date → English date (বাংলা থেকে ইংরেজি)' }));
  root.appendChild(h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(150px,1fr))', gap: '10px' } }, [KP.field('বছর / Year (বঙ্গাব্দ)', by), KP.field('মাস / Month', bm), KP.field('তারিখ / Day', bd)]));
  root.appendChild(o2);
  // ---- month table for this Bangla year ----
  var yt = h('div', { style: { overflowX: 'auto' } });
  function table() {
    var y = +by.value || tb.y, L = lens(y), rows = [h('tr', {}, ['মাস', 'Month', 'Days', 'Starts on', 'ঋতু'].map(function (c) { return h('th', { text: c }); }))];
    M.forEach(function (n, i) { rows.push(h('tr', {}, [n, ME[i], bn(L[i]), toGreg(y, i, 1).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }), SEA[Math.floor(i / 2)][0]].map(function (c) { return h('td', { text: c }); }))); });
    yt.innerHTML = ''; yt.appendChild(h('h3', { text: 'The months of ' + bn(y) + ' বঙ্গাব্দ' })); yt.appendChild(h('table', { class: 'kp-table' }, rows));
  }
  by.addEventListener('input', table);
  root.appendChild(yt);
  root.appendChild(h('small', { text: 'Uses the revised Bangla calendar followed by the Government of Bangladesh since 1426 (2019). West Bengal and India use the traditional (sidereal) calendar, so their dates can differ by a day or more.' }));
  days(); g2b(); b2g(); table();
});
