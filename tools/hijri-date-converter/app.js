KP.mount(function (root) {
  var h = KP.h, DAY = 864e5;
  var MONTHS = ['Muharram', 'Safar', 'Rabi al-Awwal', 'Rabi al-Thani', 'Jumada al-Ula', 'Jumada al-Akhirah', 'Rajab', "Sha'ban", 'Ramadan', 'Shawwal', "Dhu al-Qi'dah", 'Dhu al-Hijjah'];
  var BN = ['মহররম', 'সফর', 'রবিউল আউয়াল', 'রবিউস সানি', 'জমাদিউল আউয়াল', 'জমাদিউস সানি', 'রজব', 'শাবান', 'রমজান', 'শাওয়াল', 'জিলকদ', 'জিলহজ'];
  var fmt;
  try { fmt = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', { day: 'numeric', month: 'numeric', year: 'numeric', timeZone: 'UTC' }); if (fmt.resolvedOptions().calendar !== 'islamic-umalqura') throw 0; }
  catch (e) { root.appendChild(h('p', { class: 'kp-err', text: 'Sorry, this browser does not include the Islamic (Umm al-Qura) calendar. Please try the latest Chrome, Edge, Firefox or Safari.' })); return; }
  function loc() { var n = new Date(); return new Date(Date.UTC(n.getFullYear(), n.getMonth(), n.getDate())); }
  function toH(d) { var p = {}; fmt.formatToParts(d).forEach(function (x) { p[x.type] = x.value; }); return { y: parseInt(p.year, 10), m: parseInt(p.month, 10), d: parseInt(p.day, 10) }; }
  function utc(s) { var a = s.split('-'); return new Date(Date.UTC(+a[0], +a[1] - 1, +a[2])); }
  function gStr(d) { return d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }); }
  function bnNum(n) { return String(n).replace(/\d/g, function (c) { return '০১২৩৪৫৬৭৮৯'[c]; }); }
  function hStr(x) { return x.d + ' ' + MONTHS[x.m - 1] + ' ' + x.y + ' AH'; }
  function hBn(x) { return bnNum(x.d) + ' ' + BN[x.m - 1] + ' ' + bnNum(x.y) + ' হিজরি'; }
  function fromH(y, m, d) {
    var est = Date.UTC(622, 6, 19) + ((y - 1) * 354.36707 + (m - 1) * 29.530589 + (d - 1)) * DAY;
    for (var k = -45; k <= 45; k++) { var t = new Date(est + k * DAY), x = toH(t); if (x.y === y && x.m === m && x.d === d) return t; }
    return null;
  }
  var adj = KP.select([['0', 'Umm al-Qura / Saudi Arabia (no change)'], ['-1', 'Hijri date 1 day behind (common in Bangladesh)'], ['-2', 'Hijri date 2 days behind'], ['1', 'Hijri date 1 day ahead']]); adj.value = KP.store.get('hijri-adj', '0');
  // Gregorian -> Hijri
  var gIn = KP.input({ type: 'date', value: loc().toISOString().slice(0, 10) }), gOut = KP.out();
  // Hijri -> Gregorian
  var today = toH(loc());
  var hd = KP.select(Array.from({ length: 30 }, function (_, i) { return [i + 1, i + 1]; })), hm = KP.select(MONTHS.map(function (n, i) { return [i + 1, (i + 1) + '. ' + n]; })), hy = KP.input({ type: 'number', min: 1343, max: 1500, value: today.y });
  hd.value = today.d; hm.value = today.m;
  var hOut = KP.out();
  function runG() {
    KP.store.set('hijri-adj', adj.value); gOut.innerHTML = ''; if (!gIn.value) return;
    var x = toH(new Date(utc(gIn.value).getTime() + (+adj.value) * DAY));
    if (!(x.y >= 1343 && x.y <= 1500)) { gOut.appendChild(h('p', { text: 'Please choose a date between 1924 and 2077.' })); return; }
    gOut.appendChild(h('div', { class: 'kp-big', text: hStr(x) })); gOut.appendChild(h('p', { html: '<b>' + hBn(x) + '</b><br>' + gStr(utc(gIn.value)) }));
  }
  function runH() {
    hOut.innerHTML = ''; var y = KP.num(hy.value);
    if (!(y >= 1343 && y <= 1500)) { hOut.appendChild(h('p', { text: 'Enter a Hijri year between 1343 and 1500.' })); return; }
    var t = fromH(y, +hm.value, +hd.value);
    if (!t) { hOut.appendChild(h('p', { text: MONTHS[hm.value - 1] + ' ' + y + ' has only 29 days in the Umm al-Qura calendar. Choose day 1–29.' })); return; }
    t = new Date(t.getTime() - (+adj.value) * DAY);
    hOut.appendChild(h('div', { class: 'kp-big', text: gStr(t) })); hOut.appendChild(h('p', { text: hStr({ y: y, m: +hm.value, d: +hd.value }) + ' · ' + hBn({ y: y, m: +hm.value, d: +hd.value }) }));
  }
  function events() {
    var y = toH(loc()).y, list = [['Islamic New Year', 1, 1], ['Ashura', 1, 10], ['Mawlid (12 Rabi al-Awwal)', 3, 12], ['Shab-e-Barat (15 Sha\'ban)', 8, 15], ['Ramadan begins', 9, 1], ['Laylat al-Qadr (27 Ramadan, traditional)', 9, 27], ['Eid al-Fitr', 10, 1], ['Day of Arafah', 12, 9], ['Eid al-Adha', 12, 10]];
    var now = loc().getTime() - 1, rows = [];
    [y, y + 1].forEach(function (yy) { list.forEach(function (e) { var t = fromH(yy, e[1], e[2]); if (t && t.getTime() > now) rows.push([t, e[0], yy]); }); });
    rows.sort(function (a, b) { return a[0] - b[0]; });
    var tb = h('table', { class: 'kp-table' }, [h('tr', {}, [h('th', { text: 'Occasion' }), h('th', { text: 'Hijri' }), h('th', { text: 'Expected date (Umm al-Qura)' })])]);
    rows.slice(0, 9).forEach(function (r) { var x = toH(r[0]); tb.appendChild(h('tr', {}, [h('td', { text: r[1] }), h('td', { text: hStr(x) }), h('td', { text: gStr(new Date(r[0].getTime() - (+adj.value) * DAY)) })])); });
    return tb;
  }
  var evBox = h('div');
  function all() { runG(); runH(); evBox.innerHTML = ''; evBox.appendChild(events()); }
  [gIn, adj].forEach(function (e) { e.addEventListener('change', all); e.addEventListener('input', runG); });
  [hd, hm, hy].forEach(function (e) { e.addEventListener('change', runH); e.addEventListener('input', runH); });
  root.appendChild(h('div', { class: 'kp-box', html: 'Today: <b>' + hStr(today) + '</b> · ' + hBn(today) }));
  root.appendChild(KP.field('Local moon-sighting adjustment', adj, 'In Bangladesh and South Asia, Hijri dates are often 1 day behind Saudi Arabia. Choose "1 day behind" to match.'));
  root.appendChild(h('h3', { text: 'English (Gregorian) date → Hijri' })); root.appendChild(KP.field('Date', gIn)); root.appendChild(gOut);
  root.appendChild(h('h3', { text: 'Hijri date → English (Gregorian)' })); root.appendChild(KP.row([KP.field('Day', hd), KP.field('Month', hm), KP.field('Year (AH)', hy)])); root.appendChild(hOut);
  root.appendChild(h('h3', { text: 'Upcoming Islamic dates' })); root.appendChild(evBox);
  root.appendChild(h('p', { class: 'kp-note', text: 'Calculated with the Umm al-Qura calendar built into your browser. Actual dates of Ramadan and Eid depend on local moon sighting and official announcements, and can differ by a day or two. Please confirm with your local Islamic authority or scholar.' }));
  all();
});
