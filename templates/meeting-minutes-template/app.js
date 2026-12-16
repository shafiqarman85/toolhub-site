KP.mount(function (root) {
  function today() { return new Date().toISOString().slice(0, 10); }
  KP.tpl(root, { key: 'minutes', title: 'Meeting minutes', file: 'Meeting-minutes', fields: [
    { k: 'org', label: 'Organisation / team', value: 'Example Company Ltd.' }, { k: 'title', label: 'Meeting title', value: 'Monthly team meeting' },
    { k: 'date', label: 'Date', type: 'date', value: today }, { k: 'time', label: 'Time', value: '10:00 – 11:00' }, { k: 'venue', label: 'Place / online link', value: 'Conference room 2 / Google Meet' },
    { k: 'chair', label: 'Chaired by', value: 'Ayesha Rahman' }, { k: 'sec', label: 'Minutes taken by', value: 'Tanvir Ahmed' },
    { k: 'present', label: 'Present (one per line)', type: 'textarea', rows: 4, value: 'Ayesha Rahman (Chair)\nTanvir Ahmed\nSarah Khan\nJohn Smith' },
    { k: 'apol', label: 'Apologies / absent', type: 'textarea', rows: 2, value: 'Rafiq Hasan' },
    { k: 'agenda', label: 'Agenda (one item per line)', type: 'textarea', rows: 4, value: 'Minutes of the last meeting\nSales update\nNew website launch\nAny other business' },
    { k: 'notes', label: 'Discussion and decisions', type: 'textarea', rows: 7, value: '1. Minutes of the last meeting were approved.\n2. Sales grew 8% this month. Team to focus on repeat customers.\n3. Website launch moved to 15 January. Decision: hire one freelance designer.\n4. No other business.' },
    { k: 'next', label: 'Next meeting', value: 'Same time next month' }],
  rows: { k: 'actions', label: 'Action items', cols: [{ k: 't', label: 'Task', flex: 3 }, { k: 'o', label: 'Owner', flex: 1.4 }, { k: 'd', label: 'Due', flex: 1.2 }], value: [{ t: 'Share sales report with all staff', o: 'Sarah', d: '20 Dec' }, { t: 'Find and brief a freelance designer', o: 'Tanvir', d: '27 Dec' }] },
  render: function (v, e) {
    var esc = KP.tplEsc;
    function list(k, tag) { var it = String(v[k] || '').split('\n').filter(function (x) { return x.trim(); }); return it.length ? '<' + tag + '>' + it.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</' + tag + '>' : '<p class="muted">—</p>'; }
    var acts = (v.actions || []).filter(function (r) { return r.t; }).map(function (r, i) { return '<tr><td>' + (i + 1) + '</td><td>' + esc(r.t) + '</td><td>' + esc(r.o) + '</td><td>' + esc(r.d) + '</td></tr>'; }).join('');
    return '<p style="text-align:center;margin:0"><b>' + e('org') + '</b></p><h1 style="text-align:center">Minutes of Meeting</h1><p style="text-align:center;margin-top:0">' + e('title') + '</p>' +
      '<table><tr><th style="width:28%">Date</th><td>' + e.date('date') + '</td></tr><tr><th>Time</th><td>' + e('time') + '</td></tr><tr><th>Place</th><td>' + e('venue') + '</td></tr><tr><th>Chaired by</th><td>' + e('chair') + '</td></tr><tr><th>Minutes by</th><td>' + e('sec') + '</td></tr></table>' +
      '<h2>Present</h2>' + list('present', 'ul') + '<h2>Apologies</h2>' + list('apol', 'ul') + '<h2>Agenda</h2>' + list('agenda', 'ol') +
      '<h2>Discussion and decisions</h2><p>' + e.nl('notes') + '</p>' +
      '<h2>Action items</h2>' + (acts ? '<table><tr><th>#</th><th>Task</th><th>Owner</th><th>Due</th></tr>' + acts + '</table>' : '<p class="muted">None</p>') +
      '<h2>Next meeting</h2><p>' + e('next') + '</p>' +
      '<table style="border:0;margin-top:40px"><tr><td style="border:0">____________________<br>' + e('chair') + '<br>Chair</td><td style="border:0;text-align:right">____________________<br>' + e('sec') + '<br>Minutes taker</td></tr></table>';
  } });
});
