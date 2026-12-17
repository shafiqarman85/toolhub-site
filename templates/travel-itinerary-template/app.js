KP.mount(function (root) {
  function d(n) { var x = new Date(); x.setDate(x.getDate() + n); return x.toISOString().slice(0, 10); }
  KP.tpl(root, { key: 'itinerary', title: 'Travel Itinerary', file: 'Travel-Itinerary', fields: [
    { k: 'trip', label: 'Trip name', value: 'Family trip to Cox’s Bazar and Bandarban' },
    { k: 'who', label: 'Traveller name(s)', value: 'Your Name, Partner Name' },
    { k: 'passport', label: 'Passport / ID numbers (optional – only for a visa file)', value: '' },
    { k: 'start', label: 'Start date', type: 'date', value: function () { return d(30); } }, { k: 'end', label: 'End date', type: 'date', value: function () { return d(34); } },
    { k: 'flights', label: 'Flights / transport', type: 'textarea', rows: 3, value: 'Out: Dhaka → Cox’s Bazar, flight BG 000, 08:30–09:35\nReturn: Cox’s Bazar → Dhaka, flight BG 000, 18:00–19:05' },
    { k: 'stays', label: 'Hotels / stays', type: 'textarea', rows: 3, value: 'Seaside Hotel, Kolatoli Road, Cox’s Bazar (booking ref. ABC123)\nHill View Resort, Bandarban' },
    { k: 'contacts', label: 'Emergency contacts', type: 'textarea', rows: 2, value: 'Home contact: +880 1XXX-XXXXXX\nNational emergency number in Bangladesh: 999' },
    { k: 'budget', label: 'Budget notes', type: 'textarea', rows: 2, value: 'Total budget: BDT 60,000 (transport 22,000 · stay 20,000 · food 10,000 · tours 8,000)' },
    { k: 'pack', label: 'Packing list / notes', type: 'textarea', rows: 3, value: 'Passport/NID, tickets, power bank, sunscreen, light rain jacket, medicines, cash and card' }],
  rows: { k: 'days', label: 'Day-by-day plan', cols: [{ k: 'date', label: 'Date', type: 'date' }, { k: 'place', label: 'City / place' }, { k: 'plan', label: 'Plan / activities', flex: 3 }, { k: 'night', label: 'Overnight' }],
    value: [{ date: '', place: 'Cox’s Bazar', plan: 'Arrive, check in, sunset at Laboni Beach', night: 'Seaside Hotel' }, { date: '', place: 'Cox’s Bazar', plan: 'Marine Drive to Inani Beach and Himchari', night: 'Seaside Hotel' }, { date: '', place: 'Bandarban', plan: 'Road trip, Nilgiri viewpoint', night: 'Hill View Resort' }, { date: '', place: 'Bandarban', plan: 'Boga Lake day trip (check local permits)', night: 'Hill View Resort' }, { date: '', place: 'Home', plan: 'Return journey', night: '—' }] },
  render: function (v, e) {
    var esc = KP.tplEsc, base = v.start ? new Date(v.start + 'T12:00:00') : null;
    var rows = (v.days || []).map(function (r, i) {
      var dt = r.date ? new Date(r.date + 'T12:00:00') : base ? new Date(base.getTime() + i * 864e5) : null;
      var ds = dt && !isNaN(dt) ? dt.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }) : '';
      return '<tr><td style="white-space:nowrap">Day ' + (i + 1) + '<br><span class="muted">' + ds + '</span></td><td>' + esc(r.place) + '</td><td>' + esc(r.plan) + '</td><td>' + esc(r.night) + '</td></tr>';
    }).join('');
    var nights = v.start && v.end ? Math.round((new Date(v.end) - new Date(v.start)) / 864e5) : 0;
    return '<h1>' + e('trip') + '</h1><p class="muted">Travel itinerary · ' + e.date('start') + ' – ' + e.date('end') + (nights > 0 ? ' (' + nights + ' nights)' : '') + '</p>' +
      '<p><b>Traveller(s):</b> ' + e('who') + (v.passport ? '<br><b>Passport / ID:</b> ' + e('passport') : '') + '</p>' +
      '<h2>Day-by-day plan</h2><table><tr><th>Day</th><th>Place</th><th>Plan</th><th>Overnight</th></tr>' + rows + '</table>' +
      '<h2>Transport</h2><p>' + e.nl('flights') + '</p><h2>Accommodation</h2><p>' + e.nl('stays') + '</p>' +
      (v.budget ? '<h2>Budget</h2><p>' + e.nl('budget') + '</p>' : '') + '<h2>Emergency contacts</h2><p>' + e.nl('contacts') + '</p>' + (v.pack ? '<h2>Packing list and notes</h2><p>' + e.nl('pack') + '</p>' : '');
  } });
});
