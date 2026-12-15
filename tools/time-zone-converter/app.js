KP.mount(function (root) {
  var h = KP.h, zones = (Intl.supportedValuesOf ? Intl.supportedValuesOf('timeZone') : ['UTC', 'Asia/Dhaka', 'Europe/London', 'America/New_York', 'Asia/Dubai', 'Asia/Kolkata', 'Asia/Tokyo', 'Australia/Sydney', 'Europe/Paris', 'America/Los_Angeles']);
  var here = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
  function zsel(v) { var s = KP.select(zones.map(function (z) { return [z, z.replace(/_/g, ' ')]; })); s.value = v; return s; }
  var dt = KP.input({ type: 'datetime-local' }), from = zsel(here), list = KP.store.get('tz:list', ['UTC', 'Asia/Dhaka', 'Europe/London', 'America/New_York', 'Asia/Dubai', 'Australia/Sydney']), out = h('div'), addSel = zsel('Asia/Tokyo');
  var now = new Date(); dt.value = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
  function offset(tz, d) { var p = new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' }).formatToParts(d), o = {}; p.forEach(function (x) { o[x.type] = x.value; }); return (Date.UTC(+o.year, o.month - 1, +o.day, +o.hour % 24, +o.minute, +o.second) - d.getTime()) / 60000; }
  function run() {
    if (!dt.value) return; var parts = dt.value.split(/[-T:]/).map(Number), guess = Date.UTC(parts[0], parts[1] - 1, parts[2], parts[3], parts[4]);
    var t = guess - offset(from.value, new Date(guess)) * 60000; t = guess - offset(from.value, new Date(t)) * 60000; var d = new Date(t);
    out.innerHTML = '';
    list.forEach(function (z, i) {
      var off = offset(z, d), s = (off >= 0 ? '+' : '−') + String(Math.floor(Math.abs(off) / 60)).padStart(2, '0') + ':' + String(Math.abs(off) % 60).padStart(2, '0');
      var txt = d.toLocaleString([], { timeZone: z, weekday: 'short', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
      var hr = +new Intl.DateTimeFormat('en-US', { timeZone: z, hour: 'numeric', hourCycle: 'h23' }).format(d);
      out.appendChild(h('div', { class: 'kp-fancy-row' }, [h('small', { text: 'UTC' + s }), h('div', {}, [h('b', { text: z.replace(/_/g, ' ') }), h('div', { text: txt + (hr >= 9 && hr < 18 ? '  · working hours' : (hr >= 22 || hr < 6 ? '  · night' : '')) })]), KP.btn('✕', function () { list.splice(i, 1); KP.store.set('tz:list', list); run(); }, 'ghost')]));
    });
  }
  [dt, from].forEach(function (e) { e.addEventListener('input', run); e.addEventListener('change', run); });
  root.appendChild(KP.card([KP.row([KP.field('Date and time', dt), KP.field('In time zone', from)], 'kp-two'), KP.btn('Now', function () { var n = new Date(); from.value = here; dt.value = new Date(n.getTime() - n.getTimezoneOffset() * 60000).toISOString().slice(0, 16); run(); }, 'ghost'), out,
    KP.row([addSel, KP.btn('Add city', function () { if (list.indexOf(addSel.value) < 0) list.push(addSel.value); KP.store.set('tz:list', list); run(); })])]));
  run();
});
