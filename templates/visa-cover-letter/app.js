KP.mount(function (root) {
  KP.tpl(root, { key: 'visacover', title: 'Visa cover letter', file: 'Visa-cover-letter', fields: [
    { k: 'date', label: 'Date', type: 'date', value: function () { return new Date().toISOString().slice(0, 10); } }, { k: 'embassy', label: 'Embassy / visa section', value: 'The Visa Officer\nEmbassy of Japan\nDhaka' },
    { k: 'name', label: 'Your full name (as in passport)', value: 'SHAFIQUL ISLAM' }, { k: 'pass', label: 'Passport number', value: 'A00000000' }, { k: 'job', label: 'Occupation and employer', value: 'Senior Officer, ABC Bank PLC' },
    { k: 'country', label: 'Country you will visit', value: 'Japan' }, { k: 'purpose', label: 'Purpose', value: 'tourism' }, { k: 'from', label: 'Travel from', type: 'date', value: '' }, { k: 'to', label: 'Travel to', type: 'date', value: '' },
    { k: 'plan', label: 'Short plan (cities, hotel)', type: 'textarea', value: 'I will visit Tokyo, Kyoto and Osaka and stay in hotels that are already booked (bookings attached).' },
    { k: 'money', label: 'Who pays and how', type: 'textarea', value: 'I will pay all costs myself. My bank statement and salary certificate are attached.' },
    { k: 'ties', label: 'Reasons you will return', type: 'textarea', value: 'I have a permanent job, my family lives in Dhaka, and my approved leave ends the day after my return.' },
    { k: 'docs', label: 'Documents attached (one per line)', type: 'textarea', value: 'Passport and old passports\nVisa application form and photo\nFlight reservation\nHotel bookings\nBank statement (6 months) and solvency certificate\nNOC and salary certificate from employer' },
    { k: 'phone', label: 'Phone and email', value: '+880 1XXX-XXXXXX · you@example.com' }],
  render: function (v, e) {
    var esc = KP.tplEsc, docs = String(v.docs || '').split('\n').filter(function (x) { return x.trim(); }).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('');
    return '<p>' + e.date('date') + '</p><p>' + e.nl('embassy') + '</p><p><b>Subject: Application for a ' + e('purpose') + ' visa to ' + e('country') + ' – ' + e('name') + ', passport no. ' + e('pass') + '</b></p><p>Dear Sir/Madam,</p>' +
      '<p>I, ' + e('name') + ', ' + e('job') + ', am applying for a ' + e('purpose') + ' visa to visit ' + e('country') + (v.from ? ' from ' + e.date('from') + (v.to ? ' to ' + e.date('to') : '') : '') + '.</p><p>' + e.nl('plan') + '</p><p>' + e.nl('money') + '</p><p>' + e.nl('ties') + '</p>' +
      '<p>Please find the following documents attached:</p><ol>' + docs + '</ol><p>I will follow all visa conditions and return to Bangladesh before my visa expires. Thank you for considering my application.</p>' +
      '<p class="sig">Yours faithfully,<br><br>' + e('name') + '<br>' + e('phone') + '</p>';
  } });
});
