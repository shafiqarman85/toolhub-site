KP.mount(function (root) {
  KP.tpl(root, { key: 'cover', title: 'Cover letter', file: 'Cover-letter', fields: [
    { k: 'name', label: 'Your name', value: 'Ayesha Rahman' }, { k: 'contact', label: 'Your phone and email', value: '+880 1XXX-XXXXXX · ayesha@example.com' }, { k: 'date', label: 'Date', type: 'date', value: function () { return new Date().toISOString().slice(0, 10); } },
    { k: 'hm', label: 'Hiring manager name', value: 'Hiring Manager' }, { k: 'company', label: 'Company', value: 'XYZ Bank PLC' }, { k: 'addr', label: 'Company address', type: 'textarea', rows: 2, value: 'Gulshan Avenue\nDhaka 1212' },
    { k: 'job', label: 'Job title', value: 'Trainee Officer' }, { k: 'where', label: 'Where you saw the job', value: 'Bdjobs.com' },
    { k: 'why', label: 'Why you fit (2–3 sentences)', type: 'textarea', value: 'I recently completed a BBA in Accounting and spent six months as an accounts intern, where I handled daily entries, bank reconciliation and VAT papers. I enjoy working with numbers and customers, and I learn new systems quickly.' },
    { k: 'company_why', label: 'Why this company', type: 'textarea', value: 'I admire your focus on digital banking for young customers, and I would like to grow my career in a team that values accuracy and service.' }],
  render: function (v, e) {
    return '<p><b>' + e('name') + '</b><br>' + e('contact') + '</p><p>' + e.date('date') + '</p><p>' + e('hm') + '<br>' + e('company') + '<br>' + e.nl('addr') + '</p>' +
      '<p><b>Subject: Application for the post of ' + e('job') + '</b></p><p>Dear ' + e('hm') + ',</p>' +
      '<p>I am writing to apply for the ' + e('job') + ' position at ' + e('company') + ', which I saw on ' + e('where') + '.</p><p>' + e.nl('why') + '</p><p>' + e.nl('company_why') + '</p>' +
      '<p>My CV is attached. I would welcome the chance to discuss how I can contribute to your team. Thank you for your time and consideration.</p><p>Yours sincerely,</p><p class="sig">' + e('name') + '</p>';
  } });
});
