KP.mount(function (root) {
  var h = KP.h, A = window.adhan;
  if (!A) { root.appendChild(h('p', { class: 'kp-err', text: 'The prayer time calculator could not load. Please check your connection and refresh.' })); return; }
  var C = [['Dhaka', 23.8103, 90.4125, 'Asia/Dhaka', 'Karachi', 'Hanafi'], ['Chattogram', 22.3569, 91.7832, 'Asia/Dhaka', 'Karachi', 'Hanafi'], ['Sylhet', 24.8949, 91.8687, 'Asia/Dhaka', 'Karachi', 'Hanafi'], ['Rajshahi', 24.3745, 88.6042, 'Asia/Dhaka', 'Karachi', 'Hanafi'], ['Khulna', 22.8456, 89.5403, 'Asia/Dhaka', 'Karachi', 'Hanafi'], ['Barishal', 22.701, 90.3535, 'Asia/Dhaka', 'Karachi', 'Hanafi'], ['Rangpur', 25.7439, 89.2752, 'Asia/Dhaka', 'Karachi', 'Hanafi'], ['Mymensingh', 24.7471, 90.4203, 'Asia/Dhaka', 'Karachi', 'Hanafi'], ['Comilla', 23.4607, 91.1809, 'Asia/Dhaka', 'Karachi', 'Hanafi'],
    ['Kolkata', 22.5726, 88.3639, 'Asia/Kolkata', 'Karachi', 'Hanafi'], ['Delhi', 28.6139, 77.209, 'Asia/Kolkata', 'Karachi', 'Hanafi'], ['Karachi', 24.8607, 67.0011, 'Asia/Karachi', 'Karachi', 'Hanafi'], ['Lahore', 31.5204, 74.3587, 'Asia/Karachi', 'Karachi', 'Hanafi'],
    ['Makkah', 21.4225, 39.8262, 'Asia/Riyadh', 'UmmAlQura', 'Shafi'], ['Madinah', 24.4672, 39.6111, 'Asia/Riyadh', 'UmmAlQura', 'Shafi'], ['Riyadh', 24.7136, 46.6753, 'Asia/Riyadh', 'UmmAlQura', 'Shafi'], ['Dubai', 25.2048, 55.2708, 'Asia/Dubai', 'Dubai', 'Shafi'], ['Doha', 25.2854, 51.531, 'Asia/Qatar', 'Qatar', 'Shafi'], ['Kuwait City', 29.3759, 47.9774, 'Asia/Kuwait', 'Kuwait', 'Shafi'], ['Muscat', 23.588, 58.3829, 'Asia/Muscat', 'MuslimWorldLeague', 'Shafi'], ['Cairo', 30.0444, 31.2357, 'Africa/Cairo', 'Egyptian', 'Shafi'], ['Istanbul', 41.0082, 28.9784, 'Europe/Istanbul', 'Turkey', 'Hanafi'],
    ['Kuala Lumpur', 3.139, 101.6869, 'Asia/Kuala_Lumpur', 'Singapore', 'Shafi'], ['Singapore', 1.3521, 103.8198, 'Asia/Singapore', 'Singapore', 'Shafi'], ['Jakarta', -6.2088, 106.8456, 'Asia/Jakarta', 'Singapore', 'Shafi'],
    ['London', 51.5074, -0.1278, 'Europe/London', 'MoonsightingCommittee', 'Hanafi'], ['Birmingham', 52.4862, -1.8904, 'Europe/London', 'MoonsightingCommittee', 'Hanafi'], ['Manchester', 53.4808, -2.2426, 'Europe/London', 'MoonsightingCommittee', 'Hanafi'], ['Paris', 48.8566, 2.3522, 'Europe/Paris', 'MuslimWorldLeague', 'Shafi'], ['Berlin', 52.52, 13.405, 'Europe/Berlin', 'MuslimWorldLeague', 'Shafi'], ['Rome', 41.9028, 12.4964, 'Europe/Rome', 'MuslimWorldLeague', 'Shafi'],
    ['New York', 40.7128, -74.006, 'America/New_York', 'NorthAmerica', 'Shafi'], ['Toronto', 43.6532, -79.3832, 'America/Toronto', 'NorthAmerica', 'Hanafi'], ['Los Angeles', 34.0522, -118.2437, 'America/Los_Angeles', 'NorthAmerica', 'Shafi'], ['Sydney', -33.8688, 151.2093, 'Australia/Sydney', 'MuslimWorldLeague', 'Shafi'], ['Tokyo', 35.6762, 139.6503, 'Asia/Tokyo', 'MuslimWorldLeague', 'Shafi']];
  var METH = [['Karachi', 'University of Islamic Sciences, Karachi (Bangladesh, India, Pakistan)'], ['MuslimWorldLeague', 'Muslim World League'], ['Egyptian', 'Egyptian General Authority of Survey'], ['UmmAlQura', 'Umm al-Qura, Makkah'], ['Dubai', 'Dubai'], ['Qatar', 'Qatar'], ['Kuwait', 'Kuwait'], ['MoonsightingCommittee', 'Moonsighting Committee (UK and others)'], ['NorthAmerica', 'ISNA (North America)'], ['Singapore', 'Singapore / Malaysia / Indonesia'], ['Turkey', 'Diyanet (Türkiye)'], ['Tehran', 'Tehran']];
  var city = KP.select(C.map(function (c, i) { return [i, c[0]]; }).concat([['me', '📍 My location']])), meth = KP.select(METH), madh = KP.select([['Hanafi', 'Hanafi (later Asr)'], ['Shafi', 'Shafi\'i, Maliki, Hanbali']]);
  var day = KP.input({ type: 'date', value: (function () { var t = new Date(); return new Date(t - t.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); })() }), adj = KP.input({ type: 'number', value: 0, min: -10, max: 10, step: 1 });
  var tz = Intl.DateTimeFormat().resolvedOptions().timeZone, lat = C[0][1], lon = C[0][2], place = 'Dhaka', saved = KP.store.get('prayer', null);
  var big = h('div', { class: 'kp-box', style: { textAlign: 'center' } }), list = h('div'), month = h('div', { style: { overflowX: 'auto' } }), status = h('p', { class: 'kp-note', 'aria-live': 'polite' });
  var N = [['fajr', 'Fajr', 'ফজর'], ['sunrise', 'Sunrise', 'সূর্যোদয়'], ['dhuhr', 'Dhuhr', 'যোহর'], ['asr', 'Asr', 'আসর'], ['maghrib', 'Maghrib', 'মাগরিব'], ['isha', 'Isha', 'এশা']], timer;
  function t(d) { return d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', hour12: true, timeZone: tz }).replace(/^0/, ''); }
  function times(date) {
    var p = A.CalculationMethod[meth.value](); p.madhab = A.Madhab[madh.value];
    if (Math.abs(lat) > 48) p.highLatitudeRule = A.HighLatitudeRule.recommended(new A.Coordinates(lat, lon));
    var a = +adj.value || 0; if (a) p.adjustments = { fajr: a, sunrise: 0, dhuhr: a, asr: a, maghrib: a, isha: a };
    return new A.PrayerTimes(new A.Coordinates(lat, lon), date, p);
  }
  function localNoonDate() { var s = day.value.split('-').map(Number); return new Date(s[0], s[1] - 1, s[2], 12); }
  function draw() {
    KP.store.set('prayer', { city: city.value, meth: meth.value, madh: madh.value, lat: lat, lon: lon, tz: tz, place: place });
    var pt = times(localNoonDate()); list.innerHTML = '';
    var tb = h('table', { class: 'kp-table' }, [h('tr', {}, [h('th', { text: 'Prayer' }), h('th', { text: 'নামাজ' }), h('th', { text: 'Time' })])]);
    N.forEach(function (n) { tb.appendChild(h('tr', {}, [h('td', { text: n[1] }), h('td', { text: n[2] }), h('td', { text: t(pt[n[0]]), style: { fontWeight: 700 } })])); });
    var sn = new A.SunnahTimes(pt);
    tb.appendChild(h('tr', {}, [h('td', { text: 'Middle of the night' }), h('td', { text: 'মধ্যরাত' }), h('td', { text: t(sn.middleOfTheNight) })]));
    tb.appendChild(h('tr', {}, [h('td', { text: 'Last third of the night' }), h('td', { text: 'রাতের শেষ তৃতীয়াংশ' }), h('td', { text: t(sn.lastThirdOfTheNight) })]));
    list.appendChild(h('h3', { text: place + ' – ' + localNoonDate().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) }));
    list.appendChild(tb); list.appendChild(h('small', { text: 'Times shown in ' + tz.replace(/_/g, ' ') + ' time. Sehri ends at Fajr; Iftar is at Maghrib.' }));
    // month timetable
    var d0 = localNoonDate(), y = d0.getFullYear(), m = d0.getMonth(), n = new Date(y, m + 1, 0).getDate(), rows = [h('tr', {}, ['Date'].concat(N.map(function (x) { return x[1]; })).map(function (c) { return h('th', { text: c }); }))], csv = [['Date'].concat(N.map(function (x) { return x[1]; }))];
    for (var i = 1; i <= n; i++) { var p = times(new Date(y, m, i, 12)), r = [i + ' ' + d0.toLocaleDateString('en-GB', { month: 'short' })].concat(N.map(function (x) { return t(p[x[0]]); })); csv.push(r); rows.push(h('tr', { style: i === d0.getDate() ? { background: 'rgba(31,158,147,.12)', fontWeight: 700 } : null }, r.map(function (c) { return h('td', { text: c }); }))); }
    month.innerHTML = ''; month.appendChild(h('h3', { text: 'Timetable for ' + d0.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' }) }));
    month.appendChild(KP.row([KP.btn('⬇ Download CSV', function () { KP.download(csv.map(function (r) { return r.join(','); }).join('\n'), 'prayer-times-' + place.replace(/\W+/g, '-').toLowerCase() + '-' + y + '-' + (m + 1) + '.csv', 'text/csv'); }, 'ghost'), KP.btn('🖨 Print', function () { window.print(); }, 'ghost')]));
    month.appendChild(h('table', { class: 'kp-table' }, rows));
    clearInterval(timer); next(); timer = setInterval(next, 1000);
  }
  function next() {
    var now = new Date(), pt = times(now), nx = null, nm = '';
    N.forEach(function (n) { if (n[0] !== 'sunrise' && !nx && pt[n[0]] > now) { nx = pt[n[0]]; nm = n[1]; } });
    if (!nx) { var tm = new Date(now.getTime() + 864e5); nx = times(tm).fajr; nm = 'Fajr'; }
    var s = Math.max(0, Math.floor((nx - now) / 1000)), hh = Math.floor(s / 3600), mm = Math.floor(s % 3600 / 60), ss = s % 60;
    big.innerHTML = ''; big.appendChild(h('small', { text: 'Next prayer in ' + place })); big.appendChild(h('div', { text: nm + ' at ' + t(nx), style: { fontSize: '1.8rem', fontWeight: 800 } }));
    big.appendChild(h('div', { text: 'in ' + hh + 'h ' + String(mm).padStart(2, '0') + 'm ' + String(ss).padStart(2, '0') + 's', style: { fontVariantNumeric: 'tabular-nums' } }));
  }
  function pick() {
    if (city.value === 'me') {
      if (!navigator.geolocation) { status.textContent = 'Location is not available. Choose a city.'; return; }
      status.textContent = 'Finding your location…';
      navigator.geolocation.getCurrentPosition(function (p) { lat = p.coords.latitude; lon = p.coords.longitude; tz = Intl.DateTimeFormat().resolvedOptions().timeZone; place = 'Your location (' + lat.toFixed(2) + ', ' + lon.toFixed(2) + ')'; status.textContent = 'Using your location. It stays on this device.'; draw(); }, function () { status.textContent = 'Location permission was refused. Choose a city instead.'; });
      return;
    }
    var c = C[+city.value]; lat = c[1]; lon = c[2]; tz = c[3]; place = c[0]; meth.value = c[4]; madh.value = c[5]; status.textContent = ''; draw();
  }
  city.addEventListener('change', pick); [meth, madh, day, adj].forEach(function (e) { e.addEventListener('change', draw); });
  root.appendChild(big);
  root.appendChild(h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(190px,1fr))', gap: '10px' } }, [KP.field('City', city), KP.field('Date', day), KP.field('Calculation method', meth), KP.field('Asr method (madhab)', madh), KP.field('Adjust all times (minutes)', adj, 'To match your local mosque')]));
  root.appendChild(status); root.appendChild(list); root.appendChild(month);
  root.appendChild(h('p', { class: 'kp-note', text: 'Times are calculated with the open-source Adhan library and are an estimate. They can differ by a few minutes from your local mosque or the Islamic Foundation Bangladesh timetable. Please follow your local mosque or a trusted scholar, and add a few minutes of caution for Sehri and Iftar.' }));
  if (saved && saved.city != null && (saved.city === 'me' || C[+saved.city])) { city.value = saved.city; meth.value = saved.meth; madh.value = saved.madh; lat = saved.lat; lon = saved.lon; tz = saved.tz; place = saved.place; draw(); } else pick();
});
