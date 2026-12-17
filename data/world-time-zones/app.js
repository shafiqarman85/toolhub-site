KP.mount(function (root) {
  var h = KP.h, zones = Intl.supportedValuesOf ? Intl.supportedValuesOf('timeZone') : [];
  if (!zones.length) zones = ['UTC', 'Europe/London', 'Europe/Paris', 'Asia/Dhaka', 'Asia/Kolkata', 'Asia/Dubai', 'Asia/Tokyo', 'America/New_York', 'America/Los_Angeles', 'Australia/Sydney'];
  if (zones.indexOf('UTC') < 0) zones.unshift('UTC');
  var mine = Intl.DateTimeFormat().resolvedOptions().timeZone, sortK = 'off', dir = 1;
  function off(z, d) { var p = new Intl.DateTimeFormat('en-US', { timeZone: z, timeZoneName: 'longOffset' }).formatToParts(d).filter(function (x) { return x.type === 'timeZoneName'; })[0]; var s = p ? p.value : 'GMT'; var m = s.match(/GMT([+-])(\d\d):(\d\d)/); return m ? (m[1] === '-' ? -1 : 1) * (+m[2] * 60 + +m[3]) : 0; }
  function name(z, style) { try { var p = new Intl.DateTimeFormat('en-US', { timeZone: z, timeZoneName: style }).formatToParts(new Date()).filter(function (x) { return x.type === 'timeZoneName'; })[0]; return p ? p.value : ''; } catch (e) { return ''; } }
  function fo(m) { return 'UTC' + (m < 0 ? '−' : '+') + String(Math.floor(Math.abs(m) / 60)).padStart(2, '0') + ':' + String(Math.abs(m) % 60).padStart(2, '0'); }
  var jan = new Date(Date.UTC(new Date().getFullYear(), 0, 15)), jul = new Date(Date.UTC(new Date().getFullYear(), 6, 15));
  var data = zones.map(function (z) {
    var now = off(z, new Date()), a = off(z, jan), b = off(z, jul), parts = z.split('/');
    return { z: z, region: parts.length > 1 ? parts[0] : 'Other', city: parts[parts.length - 1].replace(/_/g, ' '), off: now, dst: a !== b, std: Math.min(a, b), long: name(z, 'long'), short: name(z, 'short') };
  });
  var q = KP.input({ type: 'search', placeholder: 'Search a city, zone or offset (e.g. Dhaka, +05:30, GMT)…', 'aria-label': 'Search' });
  var reg = KP.select([['', 'All regions']].concat(['Africa', 'America', 'Antarctica', 'Asia', 'Atlantic', 'Australia', 'Europe', 'Indian', 'Pacific', 'Other'].map(function (r) { return [r, r]; })));
  var dstOnly = h('input', { type: 'checkbox' }), count = h('p', { class: 'kp-note' }), wrap = h('div', { style: { overflowX: 'auto', maxHeight: '70vh', overflowY: 'auto' } });
  var top = h('div', { class: 'kp-box', style: { textAlign: 'center' } });
  function clock() { var d = new Date(); top.innerHTML = ''; top.appendChild(h('small', { text: 'Your time zone: ' + mine.replace(/_/g, ' ') + ' (' + fo(off(mine, d)) + ')' })); top.appendChild(h('div', { text: d.toLocaleTimeString('en-GB'), style: { fontSize: '2rem', fontWeight: 800, fontVariantNumeric: 'tabular-nums' } })); top.appendChild(h('small', { text: 'UTC now: ' + d.toISOString().slice(11, 19) })); }
  function rows() {
    var s = q.value.trim().toLowerCase().replace('−', '-');
    return data.filter(function (r) { if (reg.value && r.region !== reg.value) return false; if (dstOnly.checked && !r.dst) return false; return !s || (r.z + ' ' + r.city + ' ' + r.long + ' ' + r.short + ' ' + fo(r.off).replace('−', '-')).toLowerCase().indexOf(s) >= 0; })
      .sort(function (a, b) { var x = sortK === 'off' ? a.off - b.off || a.z.localeCompare(b.z) : String(a[sortK]).localeCompare(String(b[sortK])); return x * dir; });
  }
  function draw() {
    var list = rows(), d = new Date(), C = [['z', 'IANA time zone'], ['off', 'UTC offset now'], ['time', 'Local time'], ['long', 'Name'], ['dst', 'Daylight saving']];
    var t = h('table', { class: 'kp-table kp-dt' }, [h('tr', {}, C.map(function (c) { return h('th', { text: c[1] + (sortK === c[0] ? (dir > 0 ? ' ▲' : ' ▼') : ''), style: { cursor: c[0] === 'time' ? 'default' : 'pointer', whiteSpace: 'nowrap' }, onclick: function () { if (c[0] === 'time') return; if (sortK === c[0]) dir = -dir; else { sortK = c[0]; dir = 1; } draw(); } }); }))]);
    list.slice(0, 700).forEach(function (r) {
      t.appendChild(h('tr', { style: r.z === mine ? { background: 'rgba(31,158,147,.12)', fontWeight: 700 } : null }, [
        h('td', {}, [h('code', { text: r.z, style: { cursor: 'copy' }, title: 'Copy', onclick: function () { KP.copy(r.z); } })]), h('td', { text: fo(r.off), style: { whiteSpace: 'nowrap' } }),
        h('td', { text: d.toLocaleString('en-GB', { timeZone: r.z, weekday: 'short', hour: '2-digit', minute: '2-digit' }), style: { whiteSpace: 'nowrap' } }), h('td', { text: r.long + (r.short && r.short.indexOf('GMT') !== 0 ? ' (' + r.short + ')' : '') }), h('td', { text: r.dst ? 'Yes (standard ' + fo(r.std) + ')' : 'No' })]));
    });
    wrap.innerHTML = ''; wrap.appendChild(t); count.textContent = list.length + ' of ' + data.length + ' time zones. Tap a zone name to copy it.';
  }
  function csv() { var L = [['iana_zone', 'region', 'city', 'utc_offset_now', 'standard_offset', 'observes_dst', 'name']].concat(data.map(function (r) { return [r.z, r.region, r.city, fo(r.off).replace('−', '-'), fo(r.std).replace('−', '-'), r.dst ? 'yes' : 'no', r.long]; })); return L.map(function (r) { return r.map(function (c) { return /[",]/.test(c) ? '"' + String(c).replace(/"/g, '""') + '"' : c; }).join(','); }).join('\n'); }
  [q, reg].forEach(function (e) { e.addEventListener('input', draw); }); reg.addEventListener('change', draw); dstOnly.addEventListener('change', draw);
  root.appendChild(top);
  root.appendChild(h('div', { style: { display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '10px' } }, [q, reg]));
  root.appendChild(KP.row([h('label', {}, [dstOnly, ' Only zones with daylight saving time']), KP.btn('⬇ CSV', function () { KP.download(csv(), 'world-time-zones.csv', 'text/csv'); }, 'ghost'), KP.btn('⬇ JSON', function () { KP.download(JSON.stringify(data.map(function (r) { return { zone: r.z, region: r.region, city: r.city, offset_minutes_now: r.off, standard_offset_minutes: r.std, dst: r.dst, name: r.long }; }), null, 1), 'world-time-zones.json', 'application/json'); }, 'ghost')]));
  root.appendChild(count); root.appendChild(wrap);
  root.appendChild(h('small', { text: 'Source: the IANA Time Zone Database (public domain), as built into your browser. Offsets and daylight-saving rules are for the current year.' }));
  clock(); draw(); setInterval(clock, 1000); setInterval(draw, 60000);
});
