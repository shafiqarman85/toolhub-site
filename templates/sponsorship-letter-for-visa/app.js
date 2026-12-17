KP.mount(function (root) {
  function d(n) { var x = new Date(); x.setDate(x.getDate() + n); return x.toISOString().slice(0, 10); }
  KP.tpl(root, { key: 'sponsor-visa', title: 'Sponsorship Letter for Visa', file: 'Sponsorship-Letter', fields: [
    { k: 'sname', label: 'Sponsor full name', value: 'Sponsor Full Name' },
    { k: 'saddr', label: 'Sponsor address', type: 'textarea', rows: 3, value: 'House 00, Road 00\nDhaka 1200, Bangladesh' },
    { k: 'scontact', label: 'Sponsor phone / email', value: '+880 1XXX-XXXXXX · sponsor@example.com' },
    { k: 'sid', label: 'Sponsor passport / NID number', value: 'Passport No. A00000000' },
    { k: 'sjob', label: 'Sponsor occupation and employer', value: 'Senior Manager, Example Company Ltd.' },
    { k: 'sincome', label: 'Sponsor monthly income (optional)', value: 'BDT 150,000 per month' },
    { k: 'date', label: 'Letter date', type: 'date', value: function () { return d(0); } },
    { k: 'to', label: 'Addressed to', type: 'textarea', rows: 3, value: 'The Visa Officer\nEmbassy / High Commission of [Country]\nDhaka' },
    { k: 'aname', label: 'Applicant full name', value: 'Applicant Full Name' },
    { k: 'apass', label: 'Applicant passport number', value: 'A00000000' },
    { k: 'rel', label: 'Relationship to sponsor', value: 'son' },
    { k: 'purpose', label: 'Purpose of the trip', value: 'tourism and visiting historic places' },
    { k: 'country', label: 'Country to visit', value: '[Country]' },
    { k: 'from', label: 'Travel from', type: 'date', value: function () { return d(45); } }, { k: 'until', label: 'Travel until', type: 'date', value: function () { return d(59); } },
    { k: 'cover', label: 'What the sponsor will pay for', type: 'select', options: [['all', 'All costs (travel, stay, food, insurance)'], ['stay', 'Accommodation and living costs'], ['travel', 'Air tickets and travel insurance'], ['custom', 'Write my own (below)']], value: 'all' },
    { k: 'custom', label: 'Your own wording (if chosen above)', type: 'textarea', rows: 3, value: '' },
    { k: 'docs', label: 'Enclosed documents', type: 'textarea', rows: 4, value: 'Copy of my passport / NID\nBank statement for the last 6 months\nSalary certificate / trade licence\nIncome tax return certificate\nProof of relationship (birth certificate)' }],
  render: function (v, e) {
    var cover = { all: 'all expenses of this trip, including return air tickets, accommodation, food, local travel and travel medical insurance', stay: 'accommodation and daily living expenses during the stay', travel: 'return air tickets and travel medical insurance' }[v.cover] || KP.tplEsc(v.custom || '…');
    return '<p>' + e('sname') + '<br>' + e.nl('saddr') + '<br>' + e('scontact') + '</p><p>' + e.date('date') + '</p><p>' + e.nl('to') + '</p>' +
      '<p><b>Subject: Sponsorship letter for the visa application of ' + e('aname') + ' (Passport No. ' + e('apass') + ')</b></p>' +
      '<p>Dear Sir or Madam,</p>' +
      '<p>I, ' + e('sname') + ' (' + e('sid') + '), am writing to confirm that I will sponsor my ' + e('rel') + ', <b>' + e('aname') + '</b>, for a visit to ' + e('country') + ' from <b>' + e.date('from') + '</b> to <b>' + e.date('until') + '</b> for ' + e('purpose') + '.</p>' +
      '<p>I work as ' + e('sjob') + (v.sincome ? ', with an income of ' + e('sincome') : '') + '. I will pay for ' + cover + '. I have attached documents showing my financial ability to support this trip.</p>' +
      '<p>' + e('aname') + ' will return to Bangladesh before the visa expires and will follow all the rules and conditions of the visa. I take full responsibility for these expenses during the visit.</p>' +
      '<p>If you need any further information, please contact me at the phone number or email address above.</p>' +
      '<p>Thank you for considering this application.</p><p>Yours faithfully,</p><p class="sig">____________________<br>' + e('sname') + '</p>' +
      (v.docs ? '<h2>Enclosures</h2><p>' + e.nl('docs') + '</p>' : '');
  } });
});
