KP.mount(function (root) {
  KP.tpl(root, { key: 'noc', title: 'No objection certificate', file: 'NOC', fields: [
    { k: 'company', label: 'Employer name', value: 'ABC Company Ltd.' }, { k: 'caddr', label: 'Employer address', value: 'Gulshan-2, Dhaka 1212' }, { k: 'date', label: 'Date', type: 'date', value: function () { return new Date().toISOString().slice(0, 10); } },
    { k: 'embassy', label: 'Addressed to', value: 'The Visa Officer, Embassy of France, Dhaka' }, { k: 'name', label: 'Employee name', value: 'Md. Shafiqul Islam' }, { k: 'pass', label: 'Passport number', value: 'A00000000' },
    { k: 'role', label: 'Designation', value: 'Manager, Sales' }, { k: 'since', label: 'Working since', type: 'date', value: '2019-03-01' }, { k: 'salary', label: 'Monthly salary (optional)', value: 'BDT 95,000' },
    { k: 'country', label: 'Country / region to visit', value: 'France (Schengen)' }, { k: 'purpose', label: 'Purpose', value: 'tourism' }, { k: 'from', label: 'Leave from', type: 'date', value: '' }, { k: 'to', label: 'Leave to', type: 'date', value: '' },
    { k: 'signer', label: 'Signed by', value: 'Farzana Ahmed' }, { k: 'stitle', label: 'Title', value: 'Head of HR' }],
  render: function (v, e) {
    return '<p style="text-align:center"><b style="font-size:1.3rem">' + e('company') + '</b><br>' + e('caddr') + '</p><p>Date: ' + e.date('date') + '</p><p>To<br>' + e('embassy') + '</p>' +
      '<p><b>Subject: No Objection Certificate for ' + e('name') + ', passport no. ' + e('pass') + '</b></p><p>Dear Sir/Madam,</p>' +
      '<p>This is to certify that <b>' + e('name') + '</b> has been working with ' + e('company') + ' as <b>' + e('role') + '</b> since ' + e.date('since') + (v.salary ? ', with a monthly salary of ' + e('salary') : '') + '.</p>' +
      '<p>He/she has been granted leave from ' + (v.from ? e.date('from') : '[date]') + ' to ' + (v.to ? e.date('to') : '[date]') + ' to travel to ' + e('country') + ' for ' + e('purpose') + '. The company has no objection to this trip, and he/she will resume work after the leave ends.</p>' +
      '<p>All travel costs will be paid by him/her. Please contact us if you need any further information.</p><p class="sig">______________________<br>' + e('signer') + '<br>' + e('stitle') + '<br>' + e('company') + '</p>';
  } });
});
